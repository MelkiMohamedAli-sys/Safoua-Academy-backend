// models/Inscription.js
const mongoose = require("mongoose");

const InscriptionSchema = new mongoose.Schema({
  id: String,
  date_inscription: Date,
  progression :pourcentage
},
{ timestamps: true });

module.exports = mongoose.model("Inscription", InscriptionSchema);