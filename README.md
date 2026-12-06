# Full-Stack Task Tracker

A full-stack task management application built with HTML, CSS, and JavaScript on the frontend and Node.js with Express.js on the backend. Developed for TUMO Labs Station 3.

## Features

- Load and display tasks dynamically from the Express REST API
- Add new tasks with a title and priority
- Display task priorities and statuses
- Mark tasks as completed
- Delete tasks
- Serve the frontend directly through the Express server
- Use a relative API URL for frontend-backend communication

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- REST API

## Project Structure

```text
task-tracker-2026-liana-hovsepyan/
├── public/
│   └── index.html
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## How to Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/lianahovsepyan/task-tracker-2026-liana-hovsepyan.git
   ```

2. Navigate into the project directory:

   ```bash
   cd task-tracker-2026-liana-hovsepyan
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open the application in your browser:

   ```text
   http://localhost:5001
   ```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/:id/status` | Mark a task as completed |
| DELETE | `/api/tasks/:id` | Delete a task |

## Data Storage

Tasks are currently stored in an in-memory JavaScript array on the server. This means that task data is not permanently stored and will reset when the server restarts.

## Deployment

Live application URL: To be added after deployment.

