# Web Application - Clinic Appointment Management

React web application built with TypeScript, Material-UI, and React Query.

## Setup

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your API URL

# Start development server
npm start
```

The app will be available at `http://localhost:3001`

## Features

- User authentication (login/logout)
- Role-based routing
- Appointment booking
- Appointment management
- Admin dashboard
- User management (admin only)

## Project Structure

```
src/
├── api/               # API client and endpoints
│   ├── client.ts      # Axios instance with interceptors
│   ├── auth.api.ts
│   ├── appointments.api.ts
│   └── users.api.ts
├── components/        # Reusable components
│   ├── Layout.tsx
│   └── ProtectedRoute.tsx
├── contexts/          # React contexts
│   └── AuthContext.tsx
├── pages/             # Page components
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── AppointmentsPage.tsx
│   ├── BookAppointmentPage.tsx
│   ├── AdminDashboardPage.tsx
│   └── UsersPage.tsx
├── types/             # TypeScript types
└── App.tsx            # Main app component
```

## Environment Variables

```env
REACT_APP_API_URL=http://localhost:3000
```

## Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Authentication

The app uses React Context for authentication state:
- Tokens stored in localStorage
- Automatic token refresh on 401 errors
- Protected routes with role-based access

## State Management

- **React Query**: Server state (API data)
- **React Context**: Authentication state
- **Local State**: Component-level state

