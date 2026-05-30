# 📚 Student Task Manager
 
> A production-grade full-stack task management application built with
> **Java Spring Boot**, **React.js**, **MySQL**, and **Docker**.
> Featuring JWT auth, RESTful APIs, dark mode, filtering, pagination, and Docker Compose.
 
![Java](https://img.shields.io/badge/Java-17-orange?style=flat-square&logo=java)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2-6DB33F?style=flat-square&logo=spring)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square&logo=mysql)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
 
---
 
## ✨ Features
 
- **JWT Authentication** — Register, login, BCrypt password hashing, 24-hour tokens
- **Full CRUD** — Create, read, update, delete tasks with ownership verification
- **Smart Filtering** — Filter by status, priority, search by title
- **Pagination & Sorting** — Configurable page size, sort by any field
- **Dashboard** — Statistics cards, completion rate progress bar
- **Dark / Light Mode** — Persisted to localStorage, respects OS preference
- **Responsive UI** — Mobile-friendly sidebar with hamburger menu
- **Swagger Docs** — Interactive API docs at `/swagger-ui.html`
- **Docker Ready** — One command to run all 3 services
 
---
 
## 🏗️ Architecture
 
```
Frontend (React + Nginx :3000)
        ↕ HTTP/JWT
Backend (Spring Boot :8080)
        ↕ JPA/SQL
Database (MySQL :3306)
```
 
**Backend layers:** Controller → Service → Repository → Entity
**Frontend layers:** Pages → Components → Hooks → Services (Axios)
 
---
 
## 🚀 Quick Start (Docker)
 
```bash
git clone https://github.com/yourname/student-task-manager.git
cd student-task-manager
cp .env.example .env
docker-compose up --build
```
 
| Service   | URL                              |
|-----------|----------------------------------|
| Frontend  | http://localhost:3000            |
| API       | http://localhost:8080            |
| Swagger   | http://localhost:8080/swagger-ui.html |
 
---
 
## 🔧 Local Development
 
**Backend** (requires Java 17 + MySQL):
```bash
cd backend
# Edit src/main/resources/application.properties
mvn spring-boot:run
```
 
**Frontend** (requires Node.js 18+):
```bash
cd frontend
npm install
npm start
```
 
---
 
## 📡 API Endpoints
 
| Method | Endpoint              | Auth | Description            |
|--------|-----------------------|------|------------------------|
| POST   | /api/auth/register    | No   | Register new account   |
| POST   | /api/auth/login       | No   | Login, receive JWT     |
| GET    | /api/tasks            | Yes  | List tasks (paginated) |
| GET    | /api/tasks/stats      | Yes  | Dashboard statistics   |
| GET    | /api/tasks/{id}       | Yes  | Get single task        |
| POST   | /api/tasks            | Yes  | Create task            |
| PUT    | /api/tasks/{id}       | Yes  | Update task            |
| DELETE | /api/tasks/{id}       | Yes  | Delete task            |
 
**Filter examples:**
```
GET /api/tasks?status=PENDING&priority=HIGH&page=0&size=10&sortBy=dueDate&sortDir=asc
GET /api/tasks?search=exam
```
 
---
 
## 🗄️ Database Schema
 
```sql
users  (id, username, email, password, full_name, role, active, created_at, updated_at)
tasks  (id, title, description, status, priority, due_date, user_id FK, created_at, updated_at)
```
 
---
 
## 🔐 Environment Variables
 
```env
MYSQL_ROOT_PASSWORD=rootpass
MYSQL_DATABASE=taskmanager_db
MYSQL_USER=taskuser
MYSQL_PASSWORD=taskpass
JWT_SECRET=your-32-char-secret-key-here
JWT_EXPIRATION=86400000
REACT_APP_API_URL=http://localhost:8080
```
 
---
 
## 🧪 Testing
 
Import `docs/TaskManager.postman_collection.json` into Postman.
The collection auto-saves the JWT token after login.
 
---
 
## 📁 Project Structure
 
```
student-task-manager/
├── backend/          Spring Boot (Java 17, Maven)
├── frontend/         React 18 (Axios, React Router)
├── docs/             Postman collection, SQL schema
├── docker-compose.yml
└── .env.example
```
 
---
 
## 🛠️ Built With
 
Java 17 · Spring Boot 3.2 · Spring Security · Spring Data JPA · Hibernate
MySQL 8 · Lombok · JJWT · SpringDoc OpenAPI · Maven
React 18 · React Router v6 · Axios · react-hot-toast · date-fns
Docker · Docker Compose · Nginx
 
---
 
## 📄 License
 
MIT — free to use for personal and portfolio projects.
