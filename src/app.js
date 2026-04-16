const express = require('express');
const cors = require('cors');
const authRoutes = require('./modules/auth/auth.routes');
const todoRoutes = require('./modules/todo/todo.routes');
const { protect } = require('./middlewares/auth.middleware');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// Protected Test Route
app.get('/api/profile', protect, (req, res) => {
  res.json({
    success: true,
    message: 'Yeh protected route hai!',
    user: req.user
  });
});

// 404 Handler — koi route nahi mila
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route nahi mila!'
  });
});

// Global Error Handler — sabse last mein
app.use(errorHandler);

module.exports = app;