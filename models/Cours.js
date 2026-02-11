// models/Cours.js
const mongoose = require("mongoose");

const CoursSchema = new mongoose.Schema({
  id: String,
  titre: String,
  description: String,
  niveau: String,
  categorie: String,
},
{ timestamps: true });

module.exports = mongoose.model("Cours", CoursSchema);