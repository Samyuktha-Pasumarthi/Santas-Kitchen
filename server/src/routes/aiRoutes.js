const express = require("express");
const { generateRecipesFromPantry } = require("../services/aiService");
const router = express.Router();

router.post("/suggest", async (req, res) => {
  try {
    const { ingredients = [], extraIngredients = [], dietary = [], cuisine, cookingTime } = req.body;
    if (ingredients.length === 0 && extraIngredients.length === 0) {
      return res.status(400).json({ message: "Please add at least one ingredient." });
    }

    const recipe = await generateRecipesFromPantry({
      ingredients,
      extraIngredients,
      dietary,
      cuisine,
      cookingTime,
    });
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ message: "Failed to generate recipe", error: error.message });
  }
});

module.exports = router;