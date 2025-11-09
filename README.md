# 📝 To-Do App (MongoDB + Express + Node + Vanilla JS)

A simple and clean To-Do application built using:
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: MongoDB (via Mongoose)

---

## 🚀 Features
- Add, delete, and mark tasks as completed
- MongoDB Atlas integration
- RESTful API endpoints
- Clean UI and responsive layout

---

## 🧱 Project Structure
```
todo-app/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── backend/
    ├── server.js
    ├── .env
    ├── package.json
    └── models/
        └── Task.js
```

---

## ⚙️ Setup Instructions

### 1. Clone and Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure MongoDB
Create a `.env` file in `backend/` with:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 3. Run the Server
```bash
node server.js
```

### 4. Open Frontend
Open `frontend/index.html` in your browser.

---

## 🌐 API Endpoints
| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | /api/tasks | Fetch all tasks |
| POST | /api/tasks | Add a new task |
| PATCH | /api/tasks/:id | Update task (complete/incomplete) |
| DELETE | /api/tasks/:id | Delete a task |

---

## 👨‍💻 Author
Developed by **Naim Khan**  
Clean, minimal, and production-ready To-Do App 🚀
