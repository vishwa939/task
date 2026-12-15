# TaskFlow — Task Management System (MERN Stack)

A full-stack **Task Management System** built with a **Modular Monolith** architecture using **React.js + Tailwind CSS**, **Node.js + Express.js (ES Modules)**, and **MongoDB**.

## Features
- **Public Landing Pages:** Home (`/`) and About (`/about`)
- **Authentication & RBAC:** Separate Sign In (`/login`) and Register (`/register`) pages with JWT authentication and Role-Based Access Control (`user` & `admin`)
- **User Panel (`/dashboard`):** Create, Edit, Delete, Toggle Status (`Pending` / `Completed`), Search, Filter (Status & Priority), Sort, Toast notifications, and Export to CSV
- **Admin Panel (`/admin`):** View total users, total tasks, user list with per-user task counts, and inspect any user's tasks
- **Security:** `helmet`, `cors`, `express-rate-limit`, `express-mongo-sanitize`, `bcryptjs`, and `express-validator`

## Folder Structure
```text
task/
├── backend/          # Node.js + Express (ES Modules Modular Monolith)
│   ├── config/       # MongoDB connection
│   ├── shared/       # Auth, RBAC, validation, error-handling middleware
│   └── modules/      # auth/, tasks/, admin/
└── frontend/         # React.js + Vite + Tailwind CSS
    └── src/
        ├── shared/   # Axios client, navbars, ProtectedRoute, Toast
        └── features/ # landing/, auth/, tasks/, admin/
```

## Setup & Run Locally

### 1. Backend
```bash
cd backend
npm install
# Configure backend/.env (PORT, MONGO_URI, JWT_SECRET, CLIENT_URL)
npm run seed   # Creates default admin: admin@taskflow.com / Admin@123
npm run dev    # Starts server on http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
# Configure frontend/.env (VITE_API_URL=http://localhost:5000/api)
npm run dev    # Starts app on http://localhost:5173
```

## API Endpoints
| Module | Method & Route | Access | Description |
| :--- | :--- | :--- | :--- |
| Auth | `POST /api/auth/register` | Public | Register a new user |
| Auth | `POST /api/auth/login` | Public | Login & receive JWT |
| Auth | `GET /api/auth/me` | Protected | Get current user profile |
| Tasks | `GET /api/tasks` | User | List user's tasks (search, filter, sort) |
| Tasks | `POST /api/tasks` | User | Create a new task |
| Tasks | `PUT /api/tasks/:id` | Owner | Update task or status |
| Tasks | `DELETE /api/tasks/:id` | Owner | Delete a task |
| Admin | `GET /api/admin/users` | Admin | List all users + task stats |
| Admin | `GET /api/admin/users/:id/tasks` | Admin | View a specific user's tasks |
