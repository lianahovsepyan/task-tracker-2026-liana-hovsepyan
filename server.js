
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(express.json());
app.use(cors());

// Serve frontend files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// In-memory database
let tasks = [
  { id: 1, title: 'Learn JavaScript Frameworks', status: 'Completed', priority: 'High' },
  { id: 2, title: 'Build Full-Stack Express API', status: 'In Progress', priority: 'High' },
  { id: 3, title: 'Deploy Application to Cloud', status: 'Pending', priority: 'Medium' }
];

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json({ success: true, data: tasks });
});

// Create a new task
app.post('/api/tasks', (req, res) => {
  const { title, priority } = req.body;

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Title is required'
    });
  }

  const newTask = {
    id: Date.now(),
    title: title.trim(),
    status: 'Pending',
    priority: priority || 'Medium'
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    data: newTask
  });
});

// Mark a task as completed
app.patch('/api/tasks/:id/status', (req, res) => {
  const taskId = parseInt(req.params.id, 10);

  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  task.status = 'Completed';

  res.json({
    success: true,
    data: task
  });
});

// Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id, 10);

  const taskExists = tasks.some(t => t.id === taskId);

  if (!taskExists) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  tasks = tasks.filter(t => t.id !== taskId);

  res.json({
    success: true,
    message: 'Task deleted successfully'
  });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Full-stack server running on port ${PORT}`);
});

