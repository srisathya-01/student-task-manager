# 📚 Student Task Manager — Full-Stack Portfolio Project

> A production-ready full-stack web application built with **Java Spring Boot** + **React.js**  
> Featuring JWT auth, REST APIs, MySQL, Docker, and a modern responsive UI.

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React.js)                   │
│  React Router │ Axios │ Context API │ Tailwind CSS       │
│  Port: 3000                                              │
└─────────────────────┬───────────────────────────────────┘
                      │ HTTP/REST (Axios + JWT Bearer)
                      ▼
┌─────────────────────────────────────────────────────────┐
│                  BACKEND (Spring Boot)                   │
│  Controller → Service → Repository → Entity              │
│  Spring Security + JWT │ JPA/Hibernate │ Port: 8080      │
└─────────────────────┬───────────────────────────────────┘
                      │ JPA/Hibernate
                      ▼
┌─────────────────────────────────────────────────────────┐
│                  DATABASE (MySQL 8)                      │
│  users table │ tasks table │ Port: 3306                  │
└─────────────────────────────────────────────────────────┘
```

---

## 🗂️ Folder Structure

```
student-task-manager/
├── backend/                          # Spring Boot application
│   ├── src/main/java/com/taskmanager/
│   │   ├── config/                   # CORS, Security, Swagger configs
│   │   ├── controller/               # REST API endpoints
│   │   ├── dto/                      # Data Transfer Objects
│   │   │   ├── request/              # Incoming request payloads
│   │   │   └── response/             # Outgoing response payloads
│   │   ├── entity/                   # JPA Entities (User, Task)
│   │   ├── exception/                # Global exception handling
│   │   ├── repository/               # Spring Data JPA repositories
│   │   ├── security/                 # JWT filter, util, user details
│   │   │   └── jwt/
│   │   └── service/                  # Business logic interfaces
│   │       └── impl/                 # Service implementations
│   └── src/main/resources/
│       └── application.properties    # DB config, JWT secret, etc.
│
├── frontend/                         # React application
│   └── src/
│       ├── components/
│       │   ├── common/               # Button, Modal, Badge, Spinner
│       │   ├── layout/               # Sidebar, Navbar, Layout
│       │   ├── tasks/                # TaskCard, TaskForm, TaskFilter
│       │   ├── auth/                 # LoginForm, RegisterForm
│       │   └── dashboard/            # StatsCard, ProgressChart
│       ├── pages/                    # Login, Register, Dashboard, Tasks
│       ├── context/                  # AuthContext (JWT state)
│       ├── hooks/                    # useTasks, useAuth custom hooks
│       ├── services/                 # api.js (Axios instance + interceptors)
│       └── utils/                    # helpers, formatters
│
├── docker-compose.yml                # Orchestrates all 3 containers
├── .env.example                      # Example environment variables
└── README.md
```

---

## ✨ Features

### Authentication
- User registration & login
- BCrypt password hashing
- JWT token generation & validation
- Protected routes (frontend + backend)
- Role support: `STUDENT`, `ADMIN`

### Task Management
- Create, Read, Update, Delete tasks
- Task statuses: `PENDING` | `IN_PROGRESS` | `COMPLETED`
- Task priorities: `LOW` | `MEDIUM` | `HIGH`
- Due date tracking with deadline highlighting
- Search by title
- Filter by status and priority
- Pagination + sorting (due date, priority, created date)

### Dashboard
- Task statistics (total, completed, pending, overdue)
- Progress visualization
- Recent tasks overview

### UI/UX
- Dark / Light mode toggle
- Fully responsive (mobile-first)
- Toast notifications
- Confirmation modals
- Loading indicators
- Empty states
- Form validation

---

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose installed
- (For local dev) Java 17+, Node.js 18+, Maven 3.8+, MySQL 8

### Option 1: Docker (Recommended)

```bash
# Clone the repo
git clone https://github.com/yourname/student-task-manager.git
cd student-task-manager

# Copy environment file
cp .env.example .env

# Start all services
docker-compose up --build

# Access:
#   Frontend  → http://localhost:3000
#   Backend   → http://localhost:8080
#   Swagger   → http://localhost:8080/swagger-ui.html
```

### Option 2: Local Development

**Backend:**
```bash
cd backend
# Update src/main/resources/application.properties with your MySQL credentials
mvn spring-boot:run
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root:

```env
# MySQL
MYSQL_ROOT_PASSWORD=rootpass
MYSQL_DATABASE=taskmanager_db
MYSQL_USER=taskuser
MYSQL_PASSWORD=taskpass

# JWT
JWT_SECRET=your-very-long-super-secret-key-at-least-256-bits
JWT_EXPIRATION=86400000

# Backend
BACKEND_PORT=8080

# Frontend
REACT_APP_API_URL=http://localhost:8080
```

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & receive JWT |

### Tasks (all require JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (paginated) |
| GET | `/api/tasks/{id}` | Get single task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |
| GET | `/api/tasks?status=PENDING` | Filter by status |
| GET | `/api/tasks?priority=HIGH` | Filter by priority |
| GET | `/api/tasks?search=keyword` | Search by title |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get current user profile |
| PUT | `/api/users/profile` | Update profile |

---

## 🧪 Testing with Postman

1. Import `docs/TaskManager.postman_collection.json`
2. Set `baseUrl` variable to `http://localhost:8080`
3. Run **Register**, then **Login** (token auto-saved to `{{jwt_token}}`)
4. All task endpoints auto-attach the token

---

## 🏛️ Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| Spring Boot layered architecture | Separation of concerns, testability, industry standard |
| DTOs (Data Transfer Objects) | Decouple API contract from database schema, prevent over-fetching |
| Spring Security + JWT | Stateless auth, scalable, no session storage needed |
| Global Exception Handler | Consistent error responses across all endpoints |
| React Context API | Lightweight auth state management (Redux overkill for this scope) |
| Axios interceptors | Centralized JWT injection + 401 redirect handling |
| Docker Compose | One-command startup, environment parity, portfolio-ready |

---

## 📖 Learning Outcomes

Building this project teaches you:
- REST API design with Spring Boot
- JWT-based stateless authentication
- JPA/Hibernate ORM + database relationships
- React hooks, context, and component patterns
- Frontend-backend integration with Axios
- Docker containerization
- Responsive UI design
- Global error handling
- Clean architecture & SOLID principles
