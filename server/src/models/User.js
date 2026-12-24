const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    tokenVersion: { type: Number, default: 0 },
  },
  { timestamps: true },
);

// The only shape of a user that leaves the server.
userSchema.methods.toPublic = function toPublic() {
  const { id, name, email, createdAt, updatedAt } = this;
  return { id, name, email, createdAt, updatedAt };
};

module.exports = mongoose.model('User', userSchema);
