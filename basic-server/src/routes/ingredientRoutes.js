const express = require("express");
const {
  getAllIngredients,
  getIngredientById,
} = require("../controllers/ingredientController");
const router = express.Router();

// Ruta za dohvaćanje svih sastojaka
router.get("/", getAllIngredients);

// Ruta za dohvaćanje sastojka prema ID-u
router.get("/:id", getIngredientById);

module.exports = router;