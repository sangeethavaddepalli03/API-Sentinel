const app = require('./app');
const env = require('./config/env');
const logger = require('./utils/logger');
const connectDb = require('./config/db');
const mongoose = require('mongoose');

let server;

const start = async () => {
  await connectDb();
  server = app.listen(env.port, (error) => {
    if (error) throw error;
    logger.info(`API listening on port ${env.port}`);
  });
};

const shutdown = (signal) => {
  logger.info(`${signal} received, shutting down`);
  server?.close(async () => {
    await mongoose.disconnect();
    process.exit(0);
  });
};

start().catch((error) => {
  logger.fatal({ message: error.message }, 'Server failed to start');
  process.exit(1);
});

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
