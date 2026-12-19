const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    cuisine: {
      type: String,
      default: "Any cuisine",
    },
    prepTime: {
      type: String,
      default: "30 mins",
    },
    servings: {
      type: String,
      default: "2-3 servings",
    },
    ingredients: {
      type: [String],
      default: [],
    },
    instructions: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recipe", recipeSchema);