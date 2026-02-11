// models/Leçon.js
const mongoose = require("mongoose");

const LeçonSchema = new mongoose.Schema({
  id: String,
  titre: String,
  type_contenu: {type: String,enum: ["video", "pdf", "image", "texte"],required: true},
  url_media:String
},
{ timestamps: true });

module.exports = mongoose.model("Leçon", LeçonSchema);