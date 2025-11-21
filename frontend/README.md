
# Task Manager with Role-Based Access (MERN Stack)

A modern task management system built with the MERN stack featuring JWT authentication, user/admin role-based access, search/filter/pagination, and a beautiful professional UI.

---

## Features

- **User Registration & Login (JWT)**
- **Password Hashing with bcrypt**
- **Role-Based Access Control** — User and Admin privileges
- **Task CRUD:** Create, edit, view, delete tasks
- **Admin:** View/delete all tasks
- **Search, Filter, Pagination**
- **Protected Frontend Routes**
- **Responsive Modern UI**

---

## Tech Stack

- Frontend: React, Axios, React Router
- Backend: Node.js, Express
- Database: MongoDB + Mongoose
- Authentication: JWT, bcrypt
- Validation: JOI
- Styling: Modern pure CSS

---

## Project Structure

task-manager-rbac/
backend/
src/
models/
routes/
middleware/
validators/
server.js
.env
package.json
frontend/
src/
pages/
components/
context/
api.js
App.css
package.json
public/

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB (local or Atlas)

### Setup Instructions

**1. Clone the repository**
git clone https://github.com/yourusername/task-manager-rbac.git
cd task-manager-rbac

text

**2.Backend Setup**
cd backend
npm install


Create a `.env` file:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_manager_rbac
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d


Start backend:
npm run dev

API at http://localhost:5000


**3. Frontend Setup**
Open a new terminal, then:
cd frontend
npm install


Ensure your `package.json` has:
"proxy": "http://localhost:5000"


Start frontend:
npm start

App at http://localhost:3000


---

## Usage

- Register as User or Admin.
- Users: Create/Edit/Delete/View your tasks.
- Admins: View/Delete all tasks.

---

## API Endpoints

**Auth**
- `POST /api/register` — Register user/admin
- `POST /api/login` — Login, receive JWT

**Tasks**
- `POST /api/tasks` — Create new task
- `GET /api/tasks` — Get tasks (pagination, search, filter)
- `GET /api/tasks/:id` — Get task by ID
- `PUT /api/tasks/:id` — Update own task
- `DELETE /api/tasks/:id` — Delete own task (admin can delete any task)
