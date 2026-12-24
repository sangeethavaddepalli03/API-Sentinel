const logger = require('../utils/logger');

// Express recognises an error handler by its four arguments, so keep `next`.
// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, next) => {
   if (err.code === 11000) {
    err = {
      statusCode: 409,
      code: 'DUPLICATE',
      message: 'That email is already registered',
    };
  }
  const statusCode = err.statusCode || 500;
  const isServerError = statusCode >= 500;

  // Body parser errors carry the raw body, so never log the whole error object.
  if (isServerError) logger.error({ message: err.message, stack: err.stack });

  let { code, message } = err;
  if (err.type === 'entity.parse.failed') {
    code = 'INVALID_JSON';
    message = 'Request body is not valid JSON';
  } else if (err.type === 'entity.too.large') {
    code = 'PAYLOAD_TOO_LARGE';
    message = 'Request body is too large';
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code: isServerError ? 'INTERNAL_ERROR' : code || 'BAD_REQUEST',
      message: isServerError ? 'Something went wrong' : message,
      details: isServerError ? undefined : err.details,
    },
  });
};
