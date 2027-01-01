const mongoose = require("mongoose");

// One model for every module. "type" says which module an item belongs to.
module.exports = mongoose.model("Item", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, required: true, enum: ["task", "academic", "hackathon", "skill", "project", "little"] },
  title: { type: String, required: true },
  description: String,
  category: String,
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  due: String,            // YYYY-MM-DD
  registerBy: String,     // hackathons
  team: String,           // hackathons
  stack: String,          // projects
  link: String,
  liveLink: String,
  progress: { type: Number, min: 0, max: 100, default: 0 },
  done: { type: Boolean, default: false },
}, { timestamps: true }));
