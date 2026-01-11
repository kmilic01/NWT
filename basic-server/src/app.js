const express = require("express");
const bodyParser = require("body-parser");
const productRoutes = require("./routes/productRoutes");
const ingredientRoutes = require("./routes/ingredientRoutes");

const app = express();

// Middleware za parsiranje JSON tijela zahtjeva
app.use(bodyParser.json());

// Rute za proizvode
app.use("/api/products", productRoutes);

// Rute za sastojke
app.use("/api/ingredients", ingredientRoutes);

module.exports = app;