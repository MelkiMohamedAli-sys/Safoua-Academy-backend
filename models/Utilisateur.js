// models/Utilisateur.js
const mongoose = require("mongoose");

const UtilisateurSchema = new mongoose.Schema({
  id: String,
  nom: String,
  email: { type: String, unique: true },
  mot_de_passe: String,
  role: { type: String, enum: ['Étudiant', 'Enseignant', 'Admin']}
}, 
{ timestamps: true });

module.exports = mongoose.model("Utilisateur", UtilisateurSchema);
