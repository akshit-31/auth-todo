const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  try {
    // 1. Header se token lo
    const authHeader = req.headers.authorization;

    // 2. Check karo token hai ya nahi
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Token nahi mila!'
      });
    }

    // 3. "Bearer TOKEN" mein se sirf TOKEN nikalo
    const token = authHeader.split(' ')[1];

    // 4. Token verify karo
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5. User info request mein daal do
    req.user = decoded;

    // 6. Aage jaane do
    next();

  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Token invalid ya expire ho gaya!'
    });
  }
};

module.exports = { protect };