const express = require('express');
const router = express.Router();
const { protect } = require('../../middlewares/auth.middleware');
const { validateTodo } = require('../../middlewares/validate.middleware');
const { create, getAll, getOne, update, remove } = require('./todo.controller');

router.use(protect);

// Create pe validation lagao
router.post('/', validateTodo, create);
router.get('/', getAll);
router.get('/:id', getOne);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;