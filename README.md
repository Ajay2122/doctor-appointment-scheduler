# Clinic Appointment Management Platform

A production-grade, full-stack application for managing clinic appointments with role-based access control. Built with NestJS, PostgreSQL, and React.

## 🏗️ Architecture

This project follows a **monorepo structure** with clear separation of concerns:

```
Task/
├── backend/         # NestJS API server
└── web/             # React web application
```

### Technology Stack

**Backend:**
- NestJS 10.x
- PostgreSQL with Prisma ORM
- JWT authentication with refresh tokens
- Swagger/OpenAPI documentation
- Class-validator for DTO validation
- Bcrypt for password hashing

**Frontend (Web):**
- React 18 with TypeScript
- React Query for data fetching
- Material-UI for components
- React Router for navigation
- Axios for HTTP requests


### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL 14+

### 1. Database Setup

```bash
# Create PostgreSQL database
createdb clinic_db

# Or using psql
psql -U postgres
CREATE DATABASE clinic_db;
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your database credentials
# DATABASE_URL="postgresql://user:password@localhost:5432/clinic_db?schema=public"

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database (optional)
npm run prisma:seed

# Start development server
npm run start:dev
```

The API will be available at `http://localhost:3000`
Swagger documentation: `http://localhost:3000/api/docs`

### 3. Web Application Setup

```bash
cd web

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm start
```

The web app will be available at `http://localhost:3001`

## 📋 Features

### Authentication
- JWT-based authentication with access and refresh tokens
- Secure password hashing with bcrypt
- Token refresh mechanism
- Role-based access control (RBAC)

### User Roles
- **Admin**: Full system access, user management, appointment management
- **Doctor**: View and manage assigned appointments, approve/reject requests
- **Patient**: Book appointments, view own appointments, cancel appointments

### Appointments
- Create appointments (Patients)
- View appointments with role-based filtering
- Update appointment status (Doctors: approve/reject, Patients: cancel)
- Filter by status, date range, patient, doctor
- Pagination support

### Users Management (Admin Only)
- View all users with pagination
- Search users by name/email
- Filter by role
- Create, update, delete users

## 🔐 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **Refresh Tokens**: Automatic token refresh mechanism
- **Role Guards**: Route-level authorization
- **Input Validation**: DTO validation with class-validator
- **SQL Injection Protection**: Prisma ORM parameterized queries
- **CORS**: Configurable cross-origin resource sharing
- **Environment Variables**: Sensitive data in environment files

## 📁 Project Structure

### Backend (`backend/`)

```
backend/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Database seeding
├── src/
│   ├── auth/              # Authentication module
│   │   ├── guards/        # JWT and role guards
│   │   ├── strategies/    # Passport strategies
│   │   ├── decorators/    # Custom decorators
│   │   └── dto/           # Auth DTOs
│   ├── users/             # Users module
│   │   ├── dto/           # User DTOs
│   │   ├── users.service.ts
│   │   └── users.controller.ts
│   ├── appointments/      # Appointments module
│   │   ├── dto/           # Appointment DTOs
│   │   ├── appointments.service.ts
│   │   └── appointments.controller.ts
│   ├── prisma/            # Prisma service
│   └── main.ts            # Application entry point
└── package.json
```

### Web (`web/`)

```
web/
├── public/
├── src/
│   ├── api/               # API client and endpoints
│   ├── components/        # Reusable components
│   ├── contexts/          # React contexts (Auth)
│   ├── pages/             # Page components
│   ├── types/             # TypeScript types
│   └── App.tsx
└── package.json
```

## 🗄️ Database Schema

### Users Table
- `id` (UUID, Primary Key)
- `name` (String)
- `email` (String, Unique)
- `passwordHash` (String)
- `role` (Enum: ADMIN, DOCTOR, PATIENT)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Appointments Table
- `id` (UUID, Primary Key)
- `patientId` (UUID, Foreign Key → Users)
- `doctorId` (UUID, Foreign Key → Users)
- `date` (DateTime)
- `status` (Enum: PENDING, APPROVED, CANCELLED, COMPLETED)
- `notes` (String, Optional)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

## 🔌 API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/refresh` - Refresh access token

### Users (Admin Only)
- `GET /users` - Get all users (paginated, filtered)
- `GET /users/:id` - Get user by ID
- `GET /users/me` - Get current user profile
- `POST /users` - Create user
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Appointments
- `GET /appointments` - Get appointments (role-based, paginated, filtered)
- `GET /appointments/:id` - Get appointment by ID
- `POST /appointments` - Create appointment (Patient/Admin)
- `PATCH /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Delete appointment (Admin only)

Full API documentation available at `/api/docs` when backend is running.

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test
npm run test:e2e
```

### Frontend Tests
```bash
cd web
npm test
```

## 🚢 Deployment

### Backend Deployment

1. Set environment variables in production
2. Run database migrations: `npm run prisma:migrate deploy`
3. Build: `npm run build`
4. Start: `npm run start:prod`

### Web Deployment

1. Set `REACT_APP_API_URL` to production API URL
2. Build: `npm run build`
3. Deploy `build/` folder to hosting service (Vercel, Netlify, etc.)

## 🔧 Environment Variables

### Backend (.env)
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

### Web (.env)
```env
REACT_APP_API_URL=http://localhost:3000
```

## 📝 Default Credentials

After seeding the database, you can use these credentials:

- **Admin**: `admin@clinic.com` / `password123`
- **Doctor**: `doctor1@clinic.com` / `password123`
- **Patient**: `patient1@clinic.com` / `password123`

**⚠️ Change these in production!**

## 🏛️ Architecture Principles

### Clean Architecture
- Separation of concerns (Controllers, Services, Repositories)
- Dependency injection
- SOLID principles

### Security
- Input validation at DTO level
- Role-based access control
- Secure token storage
- Password hashing

### Scalability
- Modular structure for microservices migration
- Database indexing for performance
- Pagination for large datasets
- Caching-ready architecture

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is for technical evaluation purposes.

## 👨‍💻 Development Notes

- All code follows TypeScript strict mode
- ESLint and Prettier configured
- Swagger documentation auto-generated
- Error handling with proper HTTP status codes
- Logging ready for production monitoring

---


