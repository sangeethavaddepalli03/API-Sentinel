const path = require('path');

require('dotenv').config({
  path: path.resolve(__dirname, '../../.env'),
  quiet: true
});
const port = Number(process.env.PORT || 5050);
const mongoUri = process.env.MONGODB_URI;
const jwtSecret = process.env.JWT_SECRET;
const authRateLimit = Number(process.env.AUTH_RATE_LIMIT || 10);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a whole number between 1 and 65535');
}

if (!mongoUri) {
  throw new Error('MONGODB_URI is required');
}

if (!jwtSecret) {
  throw new Error('JWT_SECRET is required');
}

if (!Number.isInteger(authRateLimit) || authRateLimit < 1) {
  throw new Error('AUTH_RATE_LIMIT must be a positive integer');
}

module.exports = Object.freeze({
  nodeEnv: process.env.NODE_ENV || 'development',
  port,
  logLevel: process.env.LOG_LEVEL || 'info',
   mongoUri,
   jwtSecret,
   authRateLimit
});
