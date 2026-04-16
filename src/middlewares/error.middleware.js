const errorHandler = (err, req, res, next) => {
  // Console mein error dikhao (debugging ke liye)
  console.error(err.stack);

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', ')
    });
  }

  // Mongoose Duplicate Key Error (email already exists)
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Yeh email already registered hai!'
    });
  }

  // Mongoose Invalid ID Error
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format!'
    });
  }

  // JWT Error
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Token invalid hai!'
    });
  }

  // JWT Expired
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token expire ho gaya!'
    });
  }

  // Default Server Error
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Server mein kuch gadbad hai!'
  });
};

module.exports = errorHandler;