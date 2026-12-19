const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  getRecipes,
  saveRecipe,
  deleteRecipe,
} = require("../controllers/recipeController");

router.get("/", authMiddleware, getRecipes);
router.post("/", authMiddleware, saveRecipe);
router.delete("/:id", authMiddleware, deleteRecipe);

module.exports = router;