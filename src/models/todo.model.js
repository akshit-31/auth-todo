const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  completed: {
    type: Boolean,
    default: false  // by default todo incomplete hoga
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',  // User model se connected
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Todo', todoSchema);