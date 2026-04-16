const { registerUser, loginUser } = require('./auth.service');

// Register Controller
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email aur password required hai'
      });
    }

    const data = await registerUser(name, email, password);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Login Controller
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email aur password required hai'
      });
    }

    const data = await loginUser(email, password);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { register, login };