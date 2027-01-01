const mongoose = require("mongoose");

module.exports = mongoose.model("User", new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }, // stored hashed, never as plain text
}, { timestamps: true }));
