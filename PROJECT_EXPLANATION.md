# TaskFlow — Complete Project Explanation & Interview Guide

## 1. Project Overview
**TaskFlow** is a full-stack **Task Management System** built with the **MERN Stack** using a **Modular Monolith** architecture. It provides a public landing experience, JWT-based authentication, and **Role-Based Access Control (RBAC)** with two dedicated panels:
- **User Panel (`/dashboard`):** Create, edit, delete, toggle status (`Pending` / `Completed`), search, filter (status & priority), sort, paginate, and export tasks to CSV.
- **Admin Panel (`/admin`):** View total users and total tasks, inspect any user's tasks in a modal, and delete users (with cascade task deletion and self-delete protection).

---

## 2. Technology Stack
- **Frontend:** React.js (Vite), Tailwind CSS, React Router v6, Axios, Framer Motion, Lucide React
- **Backend:** Node.js, Express.js (ES Modules `import`/`export`), `express-validator`, `bcryptjs`, `jsonwebtoken`, `helmet`, `cors`, `express-rate-limit`, `express-mongo-sanitize`
- **Database:** MongoDB with Mongoose ODM (indexed schemas + aggregation pipelines)

---

## 3. Modular Monolith Folder Structure & File-by-File Guide

### Backend (`e:\task\backend`)
| File | Purpose |
| :--- | :--- |
| `server.js` | Entry point: configures `helmet`, `cors`, `express.json`, `mongoSanitize`, rate limiting on `/api/auth/login` & `/register`, mounts module routes, and attaches global error handler. |
| `config/db.js` | Connects to MongoDB using `MONGO_URI` from `.env`. |
| `seed.js` | Standalone script (`npm run seed`) to create the default admin (`admin@taskflow.com` / `Admin@123`). |
| `shared/utils/generateToken.js` | Signs JWTs containing `{ id, role }`. |
| `shared/middleware/authMiddleware.js` | Verifies `Authorization: Bearer <token>` and attaches `req.user`. |
| `shared/middleware/roleMiddleware.js` | RBAC guard (`authorizeRoles('admin')`) returning `403` for unauthorized roles. |
| `shared/middleware/validateRequest.js` | Checks `express-validator` results and returns `400` with field-level errors. |
| `shared/middleware/errorHandler.js` | Centralized error handler formatting Mongoose, duplicate-key (`409`), and custom errors. |
| `modules/auth/user.model.js` | User schema (`name`, `email`, hashed `password`, `role`: `'user' \| 'admin'`). |
| `modules/auth/auth.validation.js` | Validation rules for register, login, and change-password. |
| `modules/auth/auth.service.js` | Business logic for `registerUser`, `loginUser`, `getCurrentUser`, `changePassword`. |
| `modules/auth/auth.controller.js` | HTTP handlers for `/api/auth/*`. |
| `modules/auth/auth.routes.js` | Routes: `POST /register`, `POST /login`, `GET /me`, `PUT /change-password`. |
| `modules/tasks/task.model.js` | Task schema (`title`, `description`, `dueDate`, `priority`, `status`, `user` ref) + `{ user: 1, status: 1 }` index. |
| `modules/tasks/task.validation.js` | Validation rules for creating and updating tasks. |
| `modules/tasks/task.service.js` | Owner-scoped CRUD, search, filter, sort, pagination, and overall `stats`. |
| `modules/tasks/task.controller.js` | HTTP handlers for `/api/tasks/*`. |
| `modules/tasks/task.routes.js` | Protected routes: `GET /`, `POST /`, `PUT /:id`, `DELETE /:id`. |
| `modules/admin/admin.service.js` | MongoDB aggregation for per-user task counts, `getUserTasks`, and `deleteUserAndTasks`. |
| `modules/admin/admin.controller.js` | HTTP handlers for `/api/admin/*`. |
| `modules/admin/admin.routes.js` | Admin-only routes: `GET /users`, `GET /users/:id/tasks`, `DELETE /users/:id`. |

### Frontend (`e:\task\frontend/src`)
| File | Purpose |
| :--- | :--- |
| `App.jsx` | Wraps app in `ToastProvider`, `AuthProvider`, `BrowserRouter`; defines `ProtectedRoute`, `PublicOnlyRoute`, and `FallbackRedirect`. |
| `shared/api/client.js` | Axios instance using `import.meta.env.VITE_API_URL`, auto-attaches JWT, clears session on `401`. |
| `shared/context/ToastContext.jsx` | Global `showToast(message, type)` context. |
| `shared/components/Toast.jsx` | Animated top-right auto-dismissing toast notification. |
| `shared/components/PublicNavbar.jsx` | Navbar for Home, About, and Login. |
| `shared/components/DashboardNavbar.jsx` | Navbar with logo (links to `/`), user role badge, Change Password button, and Logout. |
| `shared/components/Footer.jsx` | 4-column interactive footer with newsletter form and Back-to-Top button. |
| `shared/components/ProtectedRoute.jsx` | Guards `/dashboard` (`user`) and `/admin` (`admin`) by auth & role. |
| `features/landing/pages/HomePage.jsx` | Hero section, 4 feature cards, dashboard preview, and footer. |
| `features/landing/pages/AboutPage.jsx` | Explains TaskFlow's purpose and workflow. |
| `features/auth/context/AuthContext.jsx` | Manages `user`, `token`, `login()`, `logout()`, and `/auth/me` verification. |
| `features/auth/pages/LoginPage.jsx` | Sign In form with inline validation and password visibility toggle. |
| `features/auth/pages/RegisterPage.jsx` | Registration form with inline validation; redirects to `/login` on success. |
| `features/auth/components/ChangePasswordModal.jsx` | Modal with Current, New, and Confirm Password validation. |
| `features/tasks/pages/UserDashboard.jsx` | KPI cards, search/filter/sort bar, pagination, Export CSV, and TaskForm modal. |
| `features/tasks/components/TaskFilters.jsx` | Search input, All/Pending/Completed tabs, Priority & Sort dropdowns. |
| `features/tasks/components/TaskList.jsx` | 3-column responsive grid with Framer Motion `AnimatePresence`. |
| `features/tasks/components/TaskCard.jsx` | Individual task card with priority/status pills, overdue badge, Edit/Delete. |
| `features/tasks/components/TaskForm.jsx` | Reusable Add/Edit task modal with inline validation. |
| `features/admin/pages/AdminDashboard.jsx` | Total Users & Total Tasks KPIs, UserTable, and UserTasksModal. |
| `features/admin/components/UserTable.jsx` | Table of users with task counts, View Tasks, and Delete User actions. |
| `features/admin/components/UserTasksModal.jsx` | Modal displaying a selected user's tasks. |

---

## 4. End-to-End Application Workflow
1. **Visitor:** Lands on `/` → explores `/about` → clicks **Login** (`/login`) or **Register** (`/register`).
2. **Registration:** User submits `/register` → `express-validator` validates → `bcryptjs` hashes password → saved in MongoDB (`role: 'user'`) → redirects to `/login`.
3. **Login & RBAC:** User submits `/login` → backend verifies password & signs JWT (`{ id, role }`) → frontend stores token & redirects `'user'` to `/dashboard` and `'admin'` to `/admin`.
4. **User Panel:** `UserDashboard` calls `GET /api/tasks` with query params (`search`, `status`, `priority`, `sortBy`, `order`, `page`, `limit`). Backend returns paginated tasks + overall `stats`.
5. **Admin Panel:** `AdminDashboard` calls `GET /api/admin/users` (protected by `protect` + `authorizeRoles('admin')`). Clicking a user calls `GET /api/admin/users/:id/tasks`.

---

## 5. How to Explain This to HR / Interviewer (30-Second Summary)
> *"I built **TaskFlow**, a full-stack MERN Task Management System using a **Modular Monolith** architecture. On the backend, I separated Auth, Tasks, and Admin into independent ES Modules with `express-validator`, JWT authentication, `bcryptjs`, Helmet, rate limiting, and MongoDB aggregation. On the frontend, I used React, Tailwind CSS, and Framer Motion with role-based route protection—giving regular users a full task-management dashboard and admins a dedicated panel to monitor users and inspect their tasks."*
