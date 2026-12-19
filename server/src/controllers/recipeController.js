const Recipe = require("../models/Recipe");

// GET /api/recipes
const getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(recipes);
  } catch (err) {
    console.error("getRecipes error:", err);
    res.status(500).json({ message: "Failed to fetch saved recipes." });
  }
};

// POST /api/recipes
const saveRecipe = async (req, res) => {
  try {
    const {
      title,
      description,
      cuisine,
      prepTime,
      servings,
      ingredients,
      instructions,
    } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Recipe title is required." });
    }

    const recipe = await Recipe.create({
      user: req.user._id,
      title,
      description,
      cuisine,
      prepTime,
      servings,
      ingredients,
      instructions,
    });

    res.status(201).json(recipe);
  } catch (err) {
    console.error("saveRecipe error:", err);
    res.status(500).json({ message: "Failed to save recipe." });
  }
};

// DELETE /api/recipes/:id
const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found." });
    }

    res.json({ message: "Recipe removed." });
  } catch (err) {
    console.error("deleteRecipe error:", err);
    res.status(500).json({ message: "Failed to delete recipe." });
  }
};

module.exports = { getRecipes, saveRecipe, deleteRecipe };