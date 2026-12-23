const pino = require('pino');
const env = require('../config/env');

module.exports = pino({
  level: env.nodeEnv === 'test' ? 'silent' : env.logLevel,
  redact: [
    'req.headers.authorization',
    'req.headers.cookie',
    'res.headers["set-cookie"]',
  ],
});
