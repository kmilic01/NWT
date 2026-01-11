const ingredients = require("../data/ingredients.json");

// Dohvaća sve sastojke iz baze podataka (JSON datoteke)
const getAllIngredients = (req, res) => {
  res.status(200).json(ingredients); // HTTP status 200: OK
};

// Dohvaća pojedini sastojak prema ID-u
const getIngredientById = (req, res) => {
  const ingredient = ingredients.find((i) => i.id === parseInt(req.params.id));

  if (!ingredient) {
    // HTTP status 404: Not Found
    return res.status(404).json({ error: "Ingredient not found" });
  }

  res.status(200).json(ingredient); // HTTP status 200: OK
};

module.exports = { getAllIngredients, getIngredientById };