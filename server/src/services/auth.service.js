const bcrypt = require('bcrypt');
const User = require('../models/User');
const AppError = require('../utils/AppError');

const ROUNDS = 12;
// Compared against when the email is unknown, so both failures take similar time.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', ROUNDS);

const register = async ({ name, email, password }) => {
  const hash = await bcrypt.hash(password, ROUNDS);
  // The unique index rejects duplicates, including two requests arriving together.
  return User.create({ name, email, password: hash });
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  const matches = await bcrypt.compare(password, user?.password || DUMMY_HASH);
  if (!user || !matches) {
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect');
  }
  return user;
};

const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await User.findById(userId).select('+password');
  if (!(await bcrypt.compare(currentPassword, user.password))) {
    throw new AppError(400, 'WRONG_PASSWORD', 'Current password is incorrect');
  }
  user.password = await bcrypt.hash(newPassword, ROUNDS);
  user.tokenVersion += 1; // signs out every older session
  return user.save();
};

module.exports = { register, login, changePassword };
