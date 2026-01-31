# Quick Start Guide

### Option 1: Using Docker (Recommended)

```bash
# Start PostgreSQL with Docker
docker-compose up -d

# Backend
cd backend
npm install
cp .env.example .env
# Update DATABASE_URL in .env to: postgresql://clinic_user:clinic_password@localhost:5432/clinic_db
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev

# Web (new terminal)
cd web
npm install
cp .env.example .env
npm start
```

### Option 2: Local PostgreSQL

```bash
# 1. Create database
createdb clinic_db

# 2. Backend
cd backend
npm install
cp .env.example .env
# Update DATABASE_URL in .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev

# 3. Web
cd web
npm install
cp .env.example .env
npm start
```

## 🔑 Default Login Credentials

After seeding:
- **Admin**: `admin@clinic.com` / `password123`
- **Doctor**: `doctor1@clinic.com` / `password123`
- **Patient**: `patient1@clinic.com` / `password123`

## 📍 Access Points

- **Backend API**: http://localhost:3000
- **API Docs (Swagger)**: http://localhost:3000/api/docs
- **Web App**: http://localhost:3001

## ✅ Verify Installation

1. Backend is running: Visit http://localhost:3000/api/docs
2. Web app loads: Visit http://localhost:3001
3. Login works: Use default credentials above
4. Database seeded: Check Swagger docs for `/users` endpoint

## 🐛 Troubleshooting

### Database Connection Error
- Check PostgreSQL is running: `pg_isready`
- Verify DATABASE_URL in `.env` matches your setup
- For Docker: `docker-compose ps` to check container status

### Port Already in Use
- Change PORT in backend `.env`
- Update REACT_APP_API_URL in web `.env`

### Prisma Errors
- Run `npm run prisma:generate` after schema changes
- Run `npm run prisma:migrate` to apply migrations

## 📚 Next Steps

1. Read [README.md](./README.md) for full documentation
2. Check [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
3. Explore Swagger docs at `/api/docs` for API endpoints
4. Review code structure in each module's README

---

