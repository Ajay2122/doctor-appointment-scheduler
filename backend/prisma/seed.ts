import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@clinic.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@clinic.com',
      passwordHash: hashedPassword,
      role: UserRole.ADMIN,
    },
  });

  // Create Doctors
  const doctor1 = await prisma.user.upsert({
    where: { email: 'doctor1@clinic.com' },
    update: {},
    create: {
      name: 'Dr. John Smith',
      email: 'doctor1@clinic.com',
      passwordHash: hashedPassword,
      role: UserRole.DOCTOR,
    },
  });

  const doctor2 = await prisma.user.upsert({
    where: { email: 'doctor2@clinic.com' },
    update: {},
    create: {
      name: 'Dr. Jane Doe',
      email: 'doctor2@clinic.com',
      passwordHash: hashedPassword,
      role: UserRole.DOCTOR,
    },
  });

  // Create Patients
  const patient1 = await prisma.user.upsert({
    where: { email: 'patient1@clinic.com' },
    update: {},
    create: {
      name: 'Patient One',
      email: 'patient1@clinic.com',
      passwordHash: hashedPassword,
      role: UserRole.PATIENT,
    },
  });

  const patient2 = await prisma.user.upsert({
    where: { email: 'patient2@clinic.com' },
    update: {},
    create: {
      name: 'Patient Two',
      email: 'patient2@clinic.com',
      passwordHash: hashedPassword,
      role: UserRole.PATIENT,
    },
  });

  console.log({ admin, doctor1, doctor2, patient1, patient2 });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

