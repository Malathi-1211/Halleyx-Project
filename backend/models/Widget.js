const mongoose = require("mongoose");

const widgetSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  type: { type: String, required: true },
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  w: { type: Number, required: true },
  h: { type: Number, required: true },
  title: { type: String, required: true }
});

module.exports = mongoose.model("Widget", widgetSchema);
