const jwt = require('jsonwebtoken');
const env = require('../config/env');

const COOKIE_NAME = 'token';
const MAX_AGE_MS = 24 * 60 * 60 * 1000;
const cookieOptions = {
  httpOnly: true,
  secure: env.nodeEnv === 'production',
  sameSite: 'lax',
  path: '/api',
};

const setAuthCookie = (res, user) => {
  const token = jwt.sign({ sub: user.id, ver: user.tokenVersion }, env.jwtSecret, {
    algorithm: 'HS256',
    expiresIn: MAX_AGE_MS / 1000,
  });
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: MAX_AGE_MS });
};

const clearAuthCookie = (res) => res.clearCookie(COOKIE_NAME, cookieOptions);

const verifyToken = (token) =>
  jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });

module.exports = { COOKIE_NAME, setAuthCookie, clearAuthCookie, verifyToken };
