const User = require('../models/User');
const AppError = require('../utils/AppError');
const { COOKIE_NAME, verifyToken } = require('../services/token.service');

const unauthorized = () => new AppError(401, 'UNAUTHORIZED', 'Please log in');

module.exports = async (req, res, next) => {
  let payload;
  try {
    payload = verifyToken(req.cookies[COOKIE_NAME]);
  } catch {
    throw unauthorized();
  }
  const user = await User.findById(payload.sub);
  if (!user || user.tokenVersion !== payload.ver) throw unauthorized();
  req.user = user;
  next();
};
