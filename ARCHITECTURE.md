# Architecture Documentation

## System Overview

The Clinic Appointment Management Platform is a full-stack application designed with production-grade principles, scalability, and maintainability in mind.

## Architecture Layers

### 1. Presentation Layer

**Web Application (React)**
- Component-based architecture
- React Query for server state management
- Material-UI for consistent UI/UX
- Protected routes with role-based access

### 2. Application Layer (Backend)

**NestJS Modules**
- **Auth Module**: Authentication and authorization
- **Users Module**: User management
- **Appointments Module**: Appointment business logic

**Key Patterns:**
- **Controllers**: Handle HTTP requests/responses
- **Services**: Business logic and orchestration
- **DTOs**: Data Transfer Objects for validation
- **Guards**: Route protection and authorization
- **Strategies**: Passport authentication strategies

### 3. Domain Layer

**Entities:**
- User (with roles: ADMIN, DOCTOR, PATIENT)
- Appointment (with statuses: PENDING, APPROVED, CANCELLED, COMPLETED)

**Business Rules:**
- Patients can only book appointments
- Doctors can approve/reject their appointments
- Patients can cancel their own appointments
- Admins have full access
- Appointments must be in the future

### 4. Infrastructure Layer

**Database (PostgreSQL)**
- Relational database with proper foreign keys
- Indexes on frequently queried fields
- Cascade deletes for data integrity

**Prisma ORM**
- Type-safe database access
- Migration management
- Query optimization

## Data Flow

### Authentication Flow

```
1. User submits credentials
2. Backend validates credentials
3. Backend generates JWT access token + refresh token
4. Tokens stored in client (localStorage/SecureStore)
5. Access token included in subsequent requests
6. On 401, refresh token used to get new access token
```

### Appointment Booking Flow

```
1. Patient selects doctor and date
2. Frontend validates input
3. POST /appointments with doctorId, date, notes
4. Backend validates:
   - User is patient or admin
   - Doctor exists and is a doctor
   - Date is in the future
5. Appointment created with PENDING status
6. Response returned to frontend
```

### Appointment Approval Flow

```
1. Doctor views pending appointments
2. Doctor selects approve/reject
3. PATCH /appointments/:id with status
4. Backend validates:
   - User is doctor
   - Appointment belongs to doctor
   - Status change is allowed
5. Appointment status updated
6. Response returned to frontend
```

## Security Architecture

### Authentication
- **JWT Access Tokens**: Short-lived (15 minutes)
- **Refresh Tokens**: Long-lived (7 days)
- **Token Storage**: Web: localStorage (with XSS protection)

### Authorization
- **Role-Based Access Control (RBAC)**
- **Route Guards**: Protect endpoints
- **Service-Level Checks**: Validate ownership

### Data Protection
- **Password Hashing**: Bcrypt with salt
- **Input Validation**: DTO validation
- **SQL Injection**: Prevented by Prisma ORM
- **CORS**: Configured for allowed origins

## Scalability Considerations

### Horizontal Scaling
- Stateless API (JWT tokens)
- Database connection pooling
- Shared session storage (Redis-ready)

### Performance
- Database indexes on foreign keys and dates
- Pagination for large datasets
- Query optimization with Prisma

### Microservices Ready
- Modular structure
- Clear service boundaries
- API-first design

## Error Handling

### Backend
- HTTP status codes (200, 201, 400, 401, 403, 404, 409, 500)
- Exception filters for consistent error responses
- Validation error messages

### Frontend
- React Query error handling
- User-friendly error messages
- Retry logic for network errors

## Testing Strategy

### Unit Tests
- Service layer business logic
- Utility functions
- Validation schemas

### Integration Tests
- API endpoints
- Database operations
- Authentication flows

### E2E Tests
- Complete user workflows
- Cross-browser testing

## Deployment Architecture

### Development
- Local PostgreSQL
- Hot reload for all services
- Development environment variables

### Production
- Containerized services (Docker-ready)
- Environment-based configuration
- Database migrations
- Health check endpoints

## Monitoring & Logging

### Logging
- Structured logging ready
- Error tracking ready
- Request/response logging

### Monitoring
- Health endpoints
- Performance metrics ready
- Database query monitoring

## Future Enhancements

### Caching
- Redis for session storage
- Query result caching
- API response caching

### Background Jobs
- Email notifications
- Appointment reminders
- Scheduled tasks

### File Uploads
- Profile pictures
- Medical documents
- Appointment attachments

### Real-time Features
- WebSocket for live updates
- Push notifications
- Live appointment status

## Code Quality

### TypeScript
- Strict mode enabled
- Type safety throughout

### Linting & Formatting
- ESLint configuration
- Prettier formatting
- Pre-commit hooks ready

### Documentation
- Swagger/OpenAPI docs
- Inline code comments
- Architecture documentation

