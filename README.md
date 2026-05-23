# Restful NE

A full-stack RESTful API application for managing students and books, built with Node.js, Express, React, and PostgreSQL.

## Features

### Backend
- ✅ Student authentication (register, login, logout)
- ✅ JWT-based authentication
- ✅ Full CRUD operations for books
- ✅ Swagger API documentation
- ✅ Input validation with Zod
- ✅ Password hashing with bcryptjs
- ✅ Rate limiting and security headers

### Frontend
- ✅ Student registration and login
- ✅ Dashboard with overview and books pages
- ✅ Full CRUD for books (add, edit, delete)
- ✅ Responsive UI with Tailwind CSS
- ✅ Notifications for user feedback
- ✅ Icons from Heroicons

## Tech Stack

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- bcryptjs
- jsonwebtoken
- Zod
- Winston (logging)
- Swagger UI

### Frontend
- React 18
- Vite
- TypeScript
- Tailwind CSS
- Mantine UI
- React Router DOM
- SWR (data fetching)
- Axios
- Heroicons

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- pnpm
- PostgreSQL

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Mukundwa-Aurore/restful-ne-024.git
   cd restful-ne-024
   ```

2. **Set up PostgreSQL:**
   - Install PostgreSQL if you haven't already
   - Create a new database:
     ```sql
     CREATE DATABASE restful_db;
     ```

3. **Configure Backend:**
   ```bash
   cd backend
   ```
   - Create a `.env` file in the `backend` directory:
     ```env
     PORT=8000
     DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/restful_db?schema=public"
     JWT_SECRET="your-super-secret-jwt-key-here"
     ```
   - Replace `YOUR_PASSWORD` with your actual PostgreSQL password
   - Install dependencies:
     ```bash
     pnpm install
     ```
   - Run Prisma migrations:
     ```bash
     npx prisma migrate dev --name init
     ```

4. **Configure Frontend:**
   ```bash
   cd ../frontend
   pnpm install
   ```

### Running the Application

1. **Start Backend:**
   ```bash
   cd backend
   pnpm dev
   ```
   Backend runs at: http://localhost:8000
   API docs: http://localhost:8000/api-docs

2. **Start Frontend:**
   ```bash
   cd frontend
   pnpm dev
   ```
   Frontend runs at: http://localhost:3000

## API Endpoints

### Students
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/students/register` | Register a new student |
| POST | `/students/login` | Login a student |
| GET | `/students/me` | Get current student (requires auth) |
| GET | `/students/logout` | Logout (requires auth) |

### Books
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books` | Get all books |
| POST | `/books` | Create a new book |
| POST | `/books/multiple` | Create multiple books |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

## Project Structure

```
Restful/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── middlewares/
│   │   ├── modules/
│   │   │   ├── books/
│   │   │   └── students/
│   │   └── utils/
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── hooks/
    │   ├── lib/
    │   ├── pages/
    │   └── types/
    └── package.json
```

## License

MIT