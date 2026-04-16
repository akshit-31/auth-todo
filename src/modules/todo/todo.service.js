const Todo = require('../../models/todo.model');

// Todo banana
const createTodo = async (title, description, userId) => {
  const todo = await Todo.create({
    title,
    description,
    userId
  });
  return todo;
};

// Apne saare todos lana
const getAllTodos = async (userId) => {
  const todos = await Todo.find({ userId });
  return todos;
};

// Ek todo lana
const getTodoById = async (id, userId) => {
  const todo = await Todo.findOne({ _id: id, userId });
  if (!todo) {
    throw new Error('Todo nahi mila!');
  }
  return todo;
};

// Todo update karna
const updateTodo = async (id, userId, updateData) => {
  const todo = await Todo.findOneAndUpdate(
    { _id: id, userId },  // sirf apna todo update ho
    updateData,
    { new: true }         // updated todo return karo
  );
  if (!todo) {
    throw new Error('Todo nahi mila!');
  }
  return todo;
};

// Todo delete karna
const deleteTodo = async (id, userId) => {
  const todo = await Todo.findOneAndDelete({ _id: id, userId });
  if (!todo) {
    throw new Error('Todo nahi mila!');
  }
  return todo;
};

module.exports = {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo
};