# Student Task Management System

## Project Overview
The Student Task Management System is a MERN stack web application that helps students organize, manage, and track their daily tasks.

## Technologies Used
- **MongoDB Atlas** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – Runtime environment
- **Axios** – API communication
- **CSS** – Styling

## Features
- Create new tasks.
- View all saved tasks.
- Update task status.
- Delete tasks.
- Track total, completed, and remaining tasks.
- Store tasks in MongoDB Atlas.
- Validate task titles.

## Project Structure
```text
student-task-manager/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd student-task-manager
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:
```bash
node server.js
```

### 3. Frontend setup
Open another terminal:
```bash
cd frontend
npm install
npm install axios
npm run dev
```

Open the local URL displayed by Vite.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Testing
- Tested task creation using PowerShell.
- Tested retrieving tasks using GET API.
- Verified that created tasks were stored in MongoDB Atlas.
- Tested task creation and status updates through the React interface.

## AI Development Experience
Code0 was installed during development. OpenRouter connection was not completed, so Code0 AI assistance was not used for code generation or review.

## Current Limitations
- No user authentication.
- No task assignment between students.
- No deployed public demo yet.

## Author
Sunitha Nenavath