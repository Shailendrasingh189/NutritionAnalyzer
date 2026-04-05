import Recipe from "../models/Recipe.model.js";

const getDashboardSummary = async (req, res) => {
  try {
     const recipes = await Recipe.find({ userId: req.user.id }).sort({ createdAt: -1 });

    const totalRecipes = recipes.length;

    const totalIngredients = recipes.reduce(
      (sum, recipe) => sum + (recipe.ingredients?.length || 0),
      0,
    );

    const averageServings =
      totalRecipes > 0
        ? (
            recipes.reduce(
              (sum, recipe) => sum + Number(recipe.servings || 0),
              0,
            ) / totalRecipes
          ).toFixed(1)
        : "0.0";

    const latestRecipe =
      totalRecipes > 0
        ? {
            _id: recipes[0]._id,
            name: recipes[0].name,
            servings: recipes[0].servings,
            ingredientsCount: recipes[0].ingredients?.length || 0,
            createdAt: recipes[0].createdAt,
          }
        : null;

    const ingredientFrequencyMap = {};

    for (const recipe of recipes) {
      for (const ing of recipe.ingredients || []) {
        const key = ing.name?.trim();
        if (!key) continue;
        ingredientFrequencyMap[key] = (ingredientFrequencyMap[key] || 0) + 1;
      }
    }

    let mostUsedIngredient = null;
    let highestCount = 0;

    for (const [ingredient, count] of Object.entries(ingredientFrequencyMap)) {
      if (count > highestCount) {
        highestCount = count;
        mostUsedIngredient = ingredient;
      }
    }

    const recentRecipes = recipes.slice(0, 5).map((recipe) => ({
      _id: recipe._id,
      name: recipe.name,
      servings: recipe.servings,
      ingredientsCount: recipe.ingredients?.length || 0,
      createdAt: recipe.createdAt,
    }));

    return res.json({
      totalRecipes,
      totalIngredients,
      averageServings,
      mostUsedIngredient: mostUsedIngredient
        ? { name: mostUsedIngredient, count: highestCount }
        : null,
      latestRecipe,
      recentRecipes,
    });
  } catch (error) {
    console.error("Dashboard summary error:", error);
    return res
      .status(500)
      .json({ message: "Failed to load dashboard summary" });
  }
};

export { getDashboardSummary };
