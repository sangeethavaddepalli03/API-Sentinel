const env = require('../config/env');
const AppError = require('../utils/AppError');

const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'];

// CSRF defence. Browsers send Origin on cross-site writes; Postman sends none.
module.exports = (req, res, next) => {
  const origin = req.get('origin');
  if (!SAFE_METHODS.includes(req.method) && origin && origin !== env.clientOrigin) {
    return next(new AppError(403, 'FORBIDDEN_ORIGIN', 'Request origin is not allowed'));
  }
  next();
};
