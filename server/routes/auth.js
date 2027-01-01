const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const reply = (res, user) => res.json({
  name: user.name,
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" }),
});

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 6)
      return res.status(400).json({ message: "Fill all fields (password: 6+ characters)" });
    const hashed = await bcrypt.hash(password, 10);
    reply(res, await User.create({ name, email, password: hashed }));
  } catch (e) {
    res.status(400).json({ message: e.code === 11000 ? "Email already registered" : "Could not register" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({ email: String(req.body.email).toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(String(req.body.password), user.password)))
      return res.status(400).json({ message: "Wrong email or password" });
    reply(res, user);
  } catch {
    res.status(500).json({ message: "Could not log in" });
  }
});

module.exports = router;
