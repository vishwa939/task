# TaskFlow — Assignment Submission Guide

## 1. Project Overview & Features
**TaskFlow** is a full-stack **Task Management System** built with the **MERN Stack** using a **Modular Monolith** architecture. It provides a public landing experience, JWT-based authentication, and **Role-Based Access Control (RBAC)** with two dedicated panels:
- **Public Pages:** Home (`/`) with hero, feature cards, dashboard preview, and interactive footer; About (`/about`).
- **Authentication:** Separate Sign In (`/login`) and Create Account (`/register`) pages with inline validation, password visibility toggle, and Change Password modal.
- **User Panel (`/dashboard`):** Create, Edit, Delete, Toggle Status (`Pending` / `Completed`), Search, Filter (Status & Priority), Sort, Pagination, Export CSV, and top-right Toast notifications.
- **Admin Panel (`/admin`):** View Total Users & Total Tasks, inspect any user's tasks in a modal, and delete users (with cascade task deletion).

---

## 2. Technology Stack & Implementation Details
- **Frontend:** React.js (Vite), Tailwind CSS, React Router v6, Axios, Framer Motion, Lucide React
- **Backend:** Node.js, Express.js (ES Modules), `express-validator`, `bcryptjs`, `jsonwebtoken`, `helmet`, `cors`, `express-rate-limit`, `express-mongo-sanitize`
- **Database:** MongoDB with Mongoose ODM (indexed schemas + aggregation pipelines)

### Modular Monolith Structure
```text
task/
├── backend/          # ES Modules: config/, shared/, modules/{auth,tasks,admin}/
└── frontend/         # React + Vite: src/shared/, src/features/{landing,auth,tasks,admin}/
```

### Key API Endpoints
- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/change-password`
- **Tasks (User):** `GET /api/tasks`, `POST /api/tasks`, `PUT /api/tasks/:id`, `DELETE /api/tasks/:id`
- **Admin (RBAC):** `GET /api/admin/users`, `GET /api/admin/users/:id/tasks`, `DELETE /api/admin/users/:id`

---

## 3. Screenshots of the Completed Application

1. **Landing Page (`/`):** Hero section (`Organize your work with TaskFlow`), 4 feature cards, interactive Dashboard Preview, and 4-column interactive Footer.

   ![Landing Page](./screenshots/1-landing.jpg)

2. **Sign In Page (`/login`):** Clean authentication card with email, password visibility toggle, and inline validation.

   ![Sign In Page](./screenshots/2-login.png)

3. **Create Account Page (`/register`):** Registration form with inline validation that redirects to `/login` upon account creation.

   ![Create Account Page](./screenshots/3-register.png)

4. **User Dashboard (`/dashboard`):** KPI summary cards (`Total Tasks`, `Pending`, `Completed`), search/filter/sort toolbar, Export CSV, and Add Task button.

   ![User Dashboard](./screenshots/4-user-dashboard.png)

5. **Add New Task Modal:** Form with Task Title, Description, Due Date, Priority (`High`/`Medium`/`Low`), and Status (`Pending`/`Completed`).

   ![Add New Task Modal](./screenshots/5-add-task.jpg)

6. **Edit Task Modal:** Pre-populated modal for updating existing task details.

   ![Edit Task Modal](./screenshots/6-edit-task.jpg)

7. **Change Password Modal:** Validates Current Password, New Password (min 6 chars), and Confirm Password.

   ![Change Password Modal](./screenshots/7-change-password.jpg)

8. **Admin Panel (`/admin`):** Displays `Total Users`, `Total Tasks`, and a Users Table with per-user task counts, `View Tasks`, and `Delete User` actions.

   ![Admin Panel](./screenshots/8-admin-panel.jpg)

9. **Admin User Task Inspection Modal:** Displays all tasks belonging to a selected user (`coder@gmail.com`) with priority and status badges.

   ![Admin User Task Inspection Modal](./screenshots/9-admin-user-tasks.jpg)

---

## 4. Working Application Demonstration (Live Demo Flow)

1. **Public & Auth Flow:**
   - Open `http://localhost:5173/` → showcase the Landing Page, About Page (`/about`), and interactive Footer.
   - Click **Login** → navigate to `/register`, create a new user account, and sign in on `/login`.
2. **User Panel (`/dashboard`):**
   - Click **+ Add Task** → create a task (`task1`, `High`, `Pending`) → observe KPI update and top-right Toast notification.
   - Click **Edit** to update the task, toggle status (`Pending` ↔ `Completed`), test **Search**, **Status/Priority Filters**, **Sort**, and **Export CSV**.
   - Click **Password** in the navbar to demonstrate **Change Password** validation.
3. **Admin Panel (`/admin`):**
   - Sign in as Admin (`admin@gmail.com` / `12341234`) → automatically redirected to `/admin`.
   - Show **Total Users** & **Total Tasks**, click **View Tasks** on a user row to inspect their tasks, and demonstrate **Delete User**.

---

## 5. Brief Explanation of Frontend, Backend & Database Integration

- **Frontend (React.js + Tailwind CSS + Framer Motion):**
  - Organized as a feature-based modular app (`landing/`, `auth/`, `tasks/`, `admin/`).
  - Uses an Axios client (`shared/api/client.js`) configured via `VITE_API_URL` from `.env`, automatically attaching the `Authorization: Bearer <token>` header to protected requests.
  - `ProtectedRoute` enforces Role-Based Access Control (RBAC) on `/dashboard` (`user`) and `/admin` (`admin`).
- **Backend (Node.js + Express.js ES Modules):**
  - Structured as a **Modular Monolith** (`modules/auth/`, `modules/tasks/`, `modules/admin/`) with shared security middleware (`helmet`, `cors`, `express-rate-limit`, `express-mongo-sanitize`, `express-validator`, JWT `protect`, and `authorizeRoles`).
  - Routes delegate to Controllers → Services → Mongoose Models, with centralized error handling (`errorHandler.js`).
- **Database (MongoDB + Mongoose):**
  - **User Model:** Stores `name`, unique `email`, `bcryptjs`-hashed `password`, and `role` (`'user'` | `'admin'`).
  - **Task Model:** Stores `title`, `description`, `dueDate`, `priority`, `status`, and a `user` (`ObjectId`) reference, indexed on `{ user: 1, status: 1 }` for fast user-scoped queries and admin aggregations.
