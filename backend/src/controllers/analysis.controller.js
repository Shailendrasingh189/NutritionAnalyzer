import { analyzeRecipe } from "../services/nutrition.service.js";
import { validateRecipePayload } from "../utils/validateRecipe.js";

const analyzeRecipeController = (req, res) => {
  try {
    const recipe = req.body;
    const errors = validateRecipePayload(recipe);

    if(errors.length > 0) {
      return res.status(400).json({message:"Validation failed", errors})
    }

    // if (!recipe || !Array.isArray(recipe.ingredients)) {
    //   return res.status(400).json({ message: "Invalid recipe payload" });
    // }

    const result = analyzeRecipe(recipe);
    return res.json(result);
  } catch (error) {
    console.error("Analyze error:", error);
    return res.status(500).json({ message: "Failed to analyze recipe" });
  }
};

export { analyzeRecipeController };
