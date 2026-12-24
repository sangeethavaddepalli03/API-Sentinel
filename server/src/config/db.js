const mongoose = require('mongoose');
const env = require('./env');

const connectDb = async () => {
  const connection = await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 5000,
  });

  console.log('Connected database:', connection.connection.name);

  return connection;
};

module.exports = connectDb;