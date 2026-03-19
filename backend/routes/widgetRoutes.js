const express = require("express");
const router = express.Router();
const Widget = require("../models/Widget");

// Get all widgets
router.get("/", async (req, res) => {
  try {
    const widgets = await Widget.find();
    res.json(widgets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create/Update widgets (bulk sync)
router.post("/sync", async (req, res) => {
  try {
    await Widget.deleteMany({});
    const savedWidgets = await Widget.insertMany(req.body);
    res.status(201).json(savedWidgets);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
