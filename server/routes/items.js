const router = require("express").Router();
const Item = require("../models/Item");

// Every query includes user: req.userId, so users only touch their own data
const safe = (fn) => async (req, res) => {
  try { await fn(req, res); }
  catch (e) { res.status(400).json({ message: e.message }); }
};

router.get("/", safe(async (req, res) => {
  res.json(await Item.find({ user: req.userId }).sort({ due: 1, createdAt: -1 }));
}));

router.post("/", safe(async (req, res) => {
  res.status(201).json(await Item.create({ ...req.body, user: req.userId }));
}));

router.put("/:id", safe(async (req, res) => {
  const { user, _id, ...changes } = req.body;
  const item = await Item.findOneAndUpdate(
    { _id: req.params.id, user: req.userId }, changes, { new: true, runValidators: true });
  item ? res.json(item) : res.status(404).json({ message: "Not found" });
}));

router.delete("/:id", safe(async (req, res) => {
  const item = await Item.findOneAndDelete({ _id: req.params.id, user: req.userId });
  item ? res.json({ success: true }) : res.status(404).json({ message: "Not found" });
}));

module.exports = router;
