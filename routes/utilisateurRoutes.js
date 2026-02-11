///// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const utilisateurController = require("../controllers/utilisateurController");

router.post("/ajouter", utilisateurController.ajouterUtilisateur);
router.get("/", utilisateurController.listerUtilisateurs);
router.get("/:id", utilisateurController.getUtilisateurById);
router.put("/:id", utilisateurController.updateUtilisateur);
router.delete("/:id", utilisateurController.deleteUtilisateur);


module.exports = router;
