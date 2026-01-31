import apiClient from './client';
import {
  Appointment,
  PaginatedResponse,
  CreateAppointmentDto,
  UpdateAppointmentDto,
  AppointmentStatus,
} from '../types';

export interface AppointmentFilters {
  page?: number;
  limit?: number;
  patientId?: string;
  doctorId?: string;
  status?: AppointmentStatus;
  dateFrom?: string;
  dateTo?: string;
}

export const appointmentsApi = {
  getAll: async (filters?: AppointmentFilters): Promise<PaginatedResponse<Appointment>> => {
    const response = await apiClient.get<PaginatedResponse<Appointment>>('/appointments', {
      params: filters,
    });
    return response.data;
  },

  getById: async (id: string): Promise<Appointment> => {
    const response = await apiClient.get<Appointment>(`/appointments/${id}`);
    return response.data;
  },

  create: async (data: CreateAppointmentDto): Promise<Appointment> => {
    const response = await apiClient.post<Appointment>('/appointments', data);
    return response.data;
  },

  update: async (id: string, data: UpdateAppointmentDto): Promise<Appointment> => {
    const response = await apiClient.patch<Appointment>(`/appointments/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/appointments/${id}`);
  },
};

