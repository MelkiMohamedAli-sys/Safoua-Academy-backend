// models/PerformanceIA.js
const mongoose = require("mongoose");

const PerformanceIASchema = new mongoose.Schema({
  id: String,
  type_exercice: String,
  score:Number,
  feedback_prononciation: String
},
{ timestamps: true });

module.exports = mongoose.model("PerformanceIA", PerformanceIASchema);