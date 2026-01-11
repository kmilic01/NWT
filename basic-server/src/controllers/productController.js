const products = require("../data/products.json");
const ingredients = require("../data/ingredients.json");

const getAllProducts = (req, res) => {
  const skip = Number(req.query.skip) || 0;
  const limit = Number(req.query.limit) || 10;
  const populate = req.query.populate === "true";

  if (skip < 0 || limit < 0) {
    return res.status(400).json({
      message: "skip and limit must be positive numbers",
    });
  }

  let result = products.slice(skip, skip + limit);

  if (populate) {
    result = result.map((product) => ({
      ...product,
      ingredients: product.ingredients
        .map((id) => ingredients.find((i) => i.id === id))
        .filter(Boolean), // removes nulls if ingredient doesn't exist
    }));
  }

  res.status(200).json({
    total: products.length,
    skip,
    limit,
    count: result.length,
    data: result,
  });
};

const getProductsByIngredients = (req, res) => {
  let ingredientIds = [];

  // Multiple ingredients: ?ingredients=1,2,3
  if (req.query.ingredients) {
    ingredientIds = req.query.ingredients
      .split(",")
      .map((id) => Number(id))
      .filter((id) => !isNaN(id));
  }

  // Single ingredient: ?ingredient=2
  if (!ingredientIds.length && req.query.ingredient) {
    const id = Number(req.query.ingredient);
    if (!isNaN(id)) {
      ingredientIds = [id];
    }
  }

  if (!ingredientIds.length) {
    return res.status(400).json({
      message: "Please provide ingredient or ingredients query parameter",
    });
  }

  const result = products.filter((product) =>
    ingredientIds.every((id) => product.ingredients.includes(id))
  );

  res.status(200).json({
    ingredients: ingredientIds,
    count: result.length,
    data: result,
  });
};

// GET /api/products/:id
const getProductById = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json(product);
};

// POST /api/products
const createProduct = (req, res) => {
  const { name, ingredients } = req.body;

  if (!name || !Array.isArray(ingredients)) {
    return res.status(400).json({
      message: "Name and ingredients array are required",
    });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    ingredients,
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  getProductsByIngredients,
};
