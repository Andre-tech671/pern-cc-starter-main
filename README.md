# PERN Stack Starter

A comprehensive full-stack starter template demonstrating the PERN (PostgreSQL, Express, React, Node.js) stack for building modern web applications.

## 📚 Overview

This project is a step-by-step guide to building a full-stack car management application. It progresses from basic Node.js to a complete PERN stack implementation.

## 🗂️ Project Structure

```
pern-cc-starter-main/
├── 01_nodejs/          # Basic Node.js HTTP server
├── 02_expressjs/       # Express.js REST API
├── 03_postgresql/      # PostgreSQL with Drizzle ORM
├── 04_reactjs/         # React frontend with Vite
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database (or Neon database for cloud PostgreSQL)
- npm or yarn

### Installation

Each module has its own `package.json`. To work with any module:

```
bash
# Navigate to the desired module
cd 01_nodejs
# or
cd 02_expressjs
# or
cd 03_postgresql
# or
cd 04_reactjs/react-crash-course

# Install dependencies
npm install
```

## 📖 Module Details

### 01_nodejs - Basic HTTP Server

A simple Node.js HTTP server that responds with "Hello, World!".

**Run:**
```
bash
cd 01_nodejs
node server.js
# Server running at http://localhost:3000/
```

**Features:**
- Native Node.js `http` module
- Basic request handling

---

### 02_expressjs - REST API

Express.js REST API with CRUD operations for a car inventory.

**Run:**
```
bash
cd 02_expressjs
npm run dev
# Server running on http://localhost:3000
```

**API Endpoints:**

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/car` | Get all cars |
| GET | `/api/v1/car/:id` | Get car by ID |
| POST | `/api/v1/car` | Create new car |

**Request Body (POST):**
```json
{
  "make": "Toyota",
  "model": "Camry",
  "year": 2024,
  "price": 25000
}
```

**Features:**
- Express.js REST API
- In-memory data storage
- JSON request/response handling

---

### 03_postgresql - Database Integration

PostgreSQL integration using Drizzle ORM with Express.js.

**Run:**
```
bash
cd 03_postgresql
# Set up your DATABASE_URL in .env file
npm run dev
# Server running on http://localhost:3000
```

**Environment Variables:**
Create a `.env` file in the `03_postgresql` directory:
```
env
DATABASE_URL=your_postgresql_connection_string
```

**API Endpoints:**

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/cars` | Get all cars |
| GET | `/api/v1/cars/:id` | Get car by ID |
| POST | `/api/v1/cars` | Create new car |
| POST | `/api/v1/login` | User login |

**Database Schema:**
```
javascript
{
  id: serial primary key,
  make: text not null,
  model: text not null,
  year: integer not null,
  price: integer not null
}
```

**Features:**
- PostgreSQL database with Drizzle ORM
- Neon serverless PostgreSQL support
- Secure credential handling with environment variables

---

### 04_reactjs - Frontend

React frontend built with Vite for the car store application.

**Run:**
```
bash
cd 04_reactjs/react-crash-course
npm run dev
# Open http://localhost:5173 in your browser
```

**Features:**
- React 19 with Vite
- Login component with token authentication
- Fetches and displays car data from API
- Conditional rendering based on authentication

## 🔧 Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **Drizzle ORM** - TypeScript ORM for PostgreSQL

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **ESLint** - Code linting

## 📝 API Integration

The React frontend communicates with the backend API:

```
javascript
// Fetch cars with authentication
fetch("/api/v1/cars", {
  headers: { Authorization: `Bearer ${token}` }
})
  .then((res) => res.json())
  .then((data) => setCars(data));
```

**Demo Login Credentials:**
- Username: `admin`
- Password: `1234`

## 🏃‍♂️ Running the Full Stack

1. **Start the backend:**
   
```
bash
   cd 03_postgresql
   npm run dev
   
```

2. **Start the frontend:**
   
```
bash
   cd 04_reactjs/react-crash-course
   npm run dev
   
```

3. Open your browser to `http://localhost:5173`

4. Login with demo credentials:
   - Username: `admin`
   - Password: `1234`

## 📦 Available Scripts

### Backend (Express/PostgreSQL)
```
bash
npm run dev    # Start development server with hot reload
```

### Frontend (React/Vite)
```
bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## 🤝 Contributing

Feel free to extend this starter with:
- Additional CRUD operations
- Authentication (JWT)
- Frontend state management (Redux/Zustand)
- TypeScript implementation
- Docker containerization

## 📄 License

ISC License

---

Built with ❤️ for learning PERN stack development
