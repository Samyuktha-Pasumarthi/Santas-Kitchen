const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const generateRecipesFromPantry = async ({
  ingredients,
  extraIngredients = [],
  dietary = [],
  cuisine = "Any cuisine",
  cookingTime = "Any time",
}) => {
  const allIngredients = [...new Set([...ingredients, ...extraIngredients])];
  if (allIngredients.length === 0) {
    throw new Error("No ingredients provided");
  }

  const prompt = `
You are Santa's Kitchen AI Chef.
Create 1 delicious, well-structured recipe tailored to these exact preferences:

- Available ingredients: ${allIngredients.join(", ")}
- Dietary preferences (must strictly follow all): ${dietary.length ? dietary.join(", ") : "None"}
- Cuisine: ${cuisine}
- Cooking time: ${cookingTime}

You may assume water and basic salt/oil are available if not listed. Keep the tone warm and festive.

Return ONLY a valid JSON object (no markdown, no backticks, no extra text) matching this exact structure:
{
  "title": "Recipe Name",
  "description": "A short, cozy 1-2 sentence description of the dish.",
  "prepTime": "25 mins",
  "servings": "2-3 servings",
  "ingredients": ["1 cup ingredient", "1 tsp spice"],
  "instructions": [
    "Step 1...",
    "Step 2...",
    "Step 3..."
  ]
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: { responseMimeType: "application/json" },
  });

  const text =
    response.text || response.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty response from Gemini");

  const cleaned = text.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
  return JSON.parse(cleaned);
};

module.exports = { generateRecipesFromPantry };