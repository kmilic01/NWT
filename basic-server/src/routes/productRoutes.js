const express = require("express");
const {
  getAllProducts,
  getProductById,
} = require("../controllers/productController");
const router = express.Router();

// Ruta za dohvaćanje svih proizvoda
router.get("/", getAllProducts);

// Ruta za dohvaćanje proizvoda prema ID-u
router.get("/:id", getProductById);

module.exports = router;