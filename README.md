# Auth Todo Backend API

Node.js + Express + MongoDB se bana hua REST API

## Tech Stack
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs

## Setup

### 1. Clone karo
git clone <your-repo-url>
cd auth-todo-backend

### 2. Dependencies install karo
npm install

### 3. .env file banao
PORT=5000
MONGO_URI=mongodb://localhost:27017/auth-todo
JWT_SECRET=meri_secret_key_123

### 4. Server chalao
npm run dev

---

## API Endpoints

### Auth Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | User register karo |
| POST | /api/auth/login | User login karo |

### Todo Routes (Protected 🔒)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/todos | Todo banao |
| GET | /api/todos | Saare todos lo |
| GET | /api/todos/:id | Ek todo lo |
| PUT | /api/todos/:id | Todo update karo |
| DELETE | /api/todos/:id | Todo delete karo |

---

## Request Examples

### Register
POST /api/auth/register
{
  "name": "Akshit",
  "email": "akshit@gmail.com",
  "password": "123456"
}

### Login
POST /api/auth/login
{
  "email": "akshit@gmail.com",
  "password": "123456"
}

### Protected Routes Header
Authorization: Bearer <token>

---

## Response Format

### Success
{
  "success": true,
  "message": "...",
  "data": {}
}

### Error
{
  "success": false,
  "message": "..."
}