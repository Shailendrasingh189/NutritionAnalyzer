const applySuggestionToRecipe = (recipe, suggestion) => {
  if (!recipe || !Array.isArray(recipe.ingredients)) {
    return recipe;
  }

  const updatedIngredients = recipe.ingredients.map((item) => ({ ...item }));

  // Rule 1: Oil Optimization
  if (suggestion.title === "Oil Optimization") {
    for (const ing of updatedIngredients) {
      if (ing.name === "Olive Oil") {
        ing.qty = 1;
        ing.unit = "tsp";
      }
    }
  }

  // Rule 2: Low Fat Swap
  if (suggestion.title === "Low Fat Swap") {
    for (const ing of updatedIngredients) {
      if (ing.name === "Paneer") {
        ing.name = "Low Fat Paneer";
      }
    }
  }

  return {
    ...recipe,
    ingredients: updatedIngredients,
  };
};

export default applySuggestionToRecipe;
