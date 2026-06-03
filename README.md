# Full Stack To-Do List Application

A beginner-friendly full-stack task tracker using MongoDB, Express, React, and Node. It supports creating, editing, deleting, and completing tasks.

## Project Structure

```
backend/
├── controllers/
├── models/
├── routes/
├── middleware/
├── config/
└── server.js

frontend/
├── src/
├── components/
├── pages/
└── App.jsx
```

## Backend Setup

1. Update the MongoDB connection string in `backend/.env`.

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_app
```

2. Install dependencies and run the server.

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

### API Endpoints

- `GET /api/tasks` → Get all tasks
- `GET /api/tasks/:id` → Get one task
- `POST /api/tasks` → Create task
- `PUT /api/tasks/:id` → Update task
- `DELETE /api/tasks/:id` → Delete task

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and proxies `/api` requests to the backend.

### Optional Frontend Env

Create `frontend/.env` to target a different API URL:

```
VITE_API_BASE_URL=http://localhost:5000
```

## Features

- Add, edit, delete, and toggle tasks
- Visual task status
- Loading + error states
- Responsive layout
- Input validation

## Notes

- Ensure MongoDB is running locally or use an Atlas connection string.
- If you use Atlas, whitelist your IP in the Network Access settings.
