const {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo
} = require('./todo.service');

// Create Todo
const create = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title required hai!'
      });
    }

    // req.user.id middleware se aaya hai
    const todo = await createTodo(title, description, req.user.id);

    res.status(201).json({
      success: true,
      message: 'Todo ban gaya!',
      data: todo
    });

  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get All Todos
const getAll = async (req, res) => {
  try {
    const todos = await getAllTodos(req.user.id);

    res.status(200).json({
      success: true,
      message: 'Saare todos mil gaye!',
      count: todos.length,
      data: todos
    });

  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get Single Todo
const getOne = async (req, res) => {
  try {
    const todo = await getTodoById(req.params.id, req.user.id);

    res.status(200).json({
      success: true,
      data: todo
    });

  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

// Update Todo
const update = async (req, res) => {
  try {
    const todo = await updateTodo(req.params.id, req.user.id, req.body);

    res.status(200).json({
      success: true,
      message: 'Todo update ho gaya!',
      data: todo
    });

  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete Todo
const remove = async (req, res) => {
  try {
    await deleteTodo(req.params.id, req.user.id);

    res.status(200).json({
      success: true,
      message: 'Todo delete ho gaya!'
    });

  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

module.exports = { create, getAll, getOne, update, remove };