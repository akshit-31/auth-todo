// Register Validation
const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || name.trim() === '') {
    errors.push('Name required hai!');
  }

  if (!email || email.trim() === '') {
    errors.push('Email required hai!');
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.push('Valid email dalo!');
  }

  if (!password) {
    errors.push('Password required hai!');
  } else if (password.length < 6) {
    errors.push('Password kam se kam 6 characters ka hona chahiye!');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }

  next();
};

// Login Validation
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || email.trim() === '') {
    errors.push('Email required hai!');
  }

  if (!password) {
    errors.push('Password required hai!');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }

  next();
};

// Todo Validation
const validateTodo = (req, res, next) => {
  const { title } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Title required hai!'
    });
  }

  if (title.length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Title 100 characters se zyada nahi hona chahiye!'
    });
  }

  next();
};

module.exports = { validateRegister, validateLogin, validateTodo };