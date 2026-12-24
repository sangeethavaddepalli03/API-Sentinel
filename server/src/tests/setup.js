require('dotenv').config({ quiet: true });
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-only-secret-that-is-long-enough-123';
process.env.AUTH_RATE_LIMIT = '100';
// Never reuse MONGODB_URI here: tests delete their database.
process.env.MONGODB_URI =
  process.env.MONGODB_URI_TEST || 'mongodb://127.0.0.1:27017/api_sentinel_test';
