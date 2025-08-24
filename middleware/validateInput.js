// # request validation middleware (Joi)
// middleware/validateInput.js
// Usage: router.post('/', validateInput(schema), controllerFn)
module.exports = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    error.statusCode = 400;
    return next(error);
  }
  req.validatedBody = value; // safe body for controllers
  next();
};
