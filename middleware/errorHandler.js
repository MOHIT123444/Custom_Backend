// # centralized error handler
// middleware/errorHandler.js
// Catches errors thrown in routes/controllers and sends structured JSON responses.

module.exports = function errorHandler(err, req, res, next) {
  console.error('Error:', err.message || err);
  const statusCode = err.statusCode || 500;
  const payload = {
    error: true,
    message: err.message || 'Internal Server Error',
  };

  // For Joi validation errors include details (optional)
  if (err.isJoi) {
    payload.details = err.details;
  }

  res.status(statusCode).json(payload);
};
