# Backend API - Clinic Appointment Management

NestJS backend API with PostgreSQL, Prisma, JWT authentication, and role-based access control.

## Setup

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your database credentials

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database (optional)
npm run prisma:seed

# Start development server
npm run start:dev
```

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:3000/api/docs`

## Project Structure

```
src/
├── auth/              # Authentication module
│   ├── guards/        # JWT and role guards
│   ├── strategies/    # Passport strategies
│   ├── decorators/    # @CurrentUser, @Roles
│   └── dto/           # Login, Register DTOs
├── users/             # Users module
│   ├── dto/           # User DTOs
│   ├── users.service.ts
│   └── users.controller.ts
├── appointments/      # Appointments module
│   ├── dto/           # Appointment DTOs
│   ├── appointments.service.ts
│   └── appointments.controller.ts
├── prisma/            # Prisma service
└── main.ts            # Application entry
```

## Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/clinic_db
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret-key
JWT_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3001
```

## Scripts

- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start:prod` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database with sample data
- `npm test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests

## Authentication

The API uses JWT tokens for authentication:

1. Login: `POST /auth/login` returns `accessToken` and `refreshToken`
2. Include token: `Authorization: Bearer <accessToken>`
3. Refresh: `POST /auth/refresh` with `refreshToken` to get new tokens

## Role-Based Access

- **ADMIN**: Full access to all endpoints
- **DOCTOR**: Can view/update their appointments
- **PATIENT**: Can create/view their own appointments

## Database Migrations

```bash
# Create a new migration
npm run prisma:migrate dev --name migration_name

# Apply migrations in production
npm run prisma:migrate deploy
```

