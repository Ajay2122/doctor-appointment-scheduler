import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateAppointmentDto,
  UpdateAppointmentDto,
  AppointmentFilters,
} from './dto';
import { PaginatedResponse } from './dto/paginated-response.dto';
import { Appointment, AppointmentStatus, UserRole } from '@prisma/client';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(
    createAppointmentDto: CreateAppointmentDto,
    patientId: string,
  ): Promise<Appointment> {
    // Verify doctor exists and is a doctor
    const doctor = await this.prisma.user.findUnique({
      where: { id: createAppointmentDto.doctorId },
    });

    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }

    if (doctor.role !== UserRole.DOCTOR) {
      throw new BadRequestException('Selected user is not a doctor');
    }

    // Check if appointment date is in the future
    const appointmentDate = new Date(createAppointmentDto.date);
    if (appointmentDate <= new Date()) {
      throw new BadRequestException('Appointment date must be in the future');
    }

    return this.prisma.appointment.create({
      data: {
        patientId,
        doctorId: createAppointmentDto.doctorId,
        date: appointmentDate,
        notes: createAppointmentDto.notes,
        status: AppointmentStatus.PENDING,
      },
      include: {
        patient: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        doctor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    filters?: AppointmentFilters,
    userRole?: UserRole,
    userId?: string,
  ): Promise<PaginatedResponse<Appointment>> {
    const p = Number(page) || 1;
    const l = Number(limit) || 10;
    const skip = Math.max(0, (p - 1) * l);

    const where: any = {};

    // Role-based filtering
    if (userRole === UserRole.PATIENT) {
      where.patientId = userId;
    } else if (userRole === UserRole.DOCTOR) {
      where.doctorId = userId;
    }
    // Admin can see all

    if (filters?.patientId) {
      where.patientId = filters.patientId;
    }

    if (filters?.doctorId) {
      where.doctorId = filters.doctorId;
    }

    if (filters?.status) {
      where.status = filters.status;
    }

    if (filters?.dateFrom || filters?.dateTo) {
      where.date = {};
      if (filters.dateFrom) {
        where.date.gte = new Date(filters.dateFrom);
      }
      if (filters.dateTo) {
        where.date.lte = new Date(filters.dateTo);
      }
    }

    const [data, total] = await Promise.all([
      this.prisma.appointment.findMany({
        where,
        skip,
        take: l,
        orderBy: { date: 'asc' },
        include: {
          patient: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          doctor: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      }),
      this.prisma.appointment.count({ where }),
    ]);

    return {
      data,
      meta: {
        page: p,
        limit: l,
        total,
        totalPages: Math.ceil(total / l),
      },
    };
  }

  async findOne(id: string, userRole: UserRole, userId: string): Promise<Appointment> {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        doctor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }

    // Role-based access control
    if (userRole === UserRole.PATIENT && appointment.patientId !== userId) {
      throw new ForbiddenException('You can only view your own appointments');
    }

    if (userRole === UserRole.DOCTOR && appointment.doctorId !== userId) {
      throw new ForbiddenException('You can only view your own appointments');
    }

    return appointment;
  }

  async update(
    id: string,
    updateAppointmentDto: UpdateAppointmentDto,
    userRole: UserRole,
    userId: string,
  ): Promise<Appointment> {
    const appointment = await this.findOne(id, userRole, userId);

    // Patients can only update their own appointments (cancel)
    if (userRole === UserRole.PATIENT) {
      if (appointment.patientId !== userId) {
        throw new ForbiddenException('You can only update your own appointments');
      }
      // Patients can only cancel
      if (updateAppointmentDto.status && updateAppointmentDto.status !== AppointmentStatus.CANCELLED) {
        throw new ForbiddenException('Patients can only cancel appointments');
      }
    }

    // Doctors can approve/reject their appointments
    if (userRole === UserRole.DOCTOR) {
      if (appointment.doctorId !== userId) {
        throw new ForbiddenException('You can only update your own appointments');
      }
      if (updateAppointmentDto.status) {
        const allowedStatuses: AppointmentStatus[] = [
          AppointmentStatus.APPROVED,
          AppointmentStatus.CANCELLED,
        ];
        if (!allowedStatuses.includes(updateAppointmentDto.status)) {
          throw new ForbiddenException('Doctors can only approve or cancel appointments');
        }
      }
    }

    const updateData: any = {};

    if (updateAppointmentDto.date) {
      const appointmentDate = new Date(updateAppointmentDto.date);
      if (appointmentDate <= new Date()) {
        throw new BadRequestException('Appointment date must be in the future');
      }
      updateData.date = appointmentDate;
    }

    if (updateAppointmentDto.status) {
      updateData.status = updateAppointmentDto.status;
    }

    if (updateAppointmentDto.notes !== undefined) {
      updateData.notes = updateAppointmentDto.notes;
    }

    return this.prisma.appointment.update({
      where: { id },
      data: updateData,
      include: {
        patient: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        doctor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async remove(id: string, userRole: UserRole, userId: string): Promise<void> {
    const appointment = await this.findOne(id, userRole, userId);

    // Only admin can delete appointments
    if (userRole !== UserRole.ADMIN) {
      throw new ForbiddenException('Only admins can delete appointments');
    }

    await this.prisma.appointment.delete({
      where: { id },
    });
  }
}

