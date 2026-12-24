const AppError = require('../utils/AppError');

module.exports = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const error = new AppError(400, 'VALIDATION_ERROR', 'Check the submitted fields');
    error.details = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    return next(error);
  }
  req.body = result.data;
  next();
};
