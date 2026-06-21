# Task Administrator API
API REST para gestión de tareas y proyectos con autenticación JWT.

# Stack
- Node.js + Express
- PostgreSQL + Prisma
- JWT + bcrypt
- Jest + Supertest

# ¿Qué hace?
- Registro e inicio de sesión con JWT
- CRUD completo de tareas y proyectos
- Protección de rutas con middleware de autenticación
- Tests automatizados con Jest y Supertest

# Endpoints

# Auth
POST /api/auth/register
POST /api/auth/login

# Tasks
GET    /api/tasks
POST   /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id

# Projects
GET    /api/projects
POST   /api/projects
GET    /api/projects/:id
PUT    /api/projects/:id
DELETE /api/projects/:id
