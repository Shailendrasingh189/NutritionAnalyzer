const validateRecipePayload = (payload) => {
  const errors = [];

  if (!payload || typeof payload !== "object") {
    return ["Recipe payload is required"];
  }

  const { name, servings, ingredients } = payload;

  if (!name || typeof name !== "string" || !name.trim()) {
    errors.push("Recipe name is required");
  }

  const servingsNumber = Number(servings);
  if (!Number.isFinite(servingsNumber) || servingsNumber < 1) {
    errors.push("Servings must be at least 1");
  }

  if (!Array.isArray(ingredients) || ingredients.length === 0) {
    errors.push("At least one ingredient is required");
  } else {
    ingredients.forEach((item, index) => {
      if (!item.name || typeof item.name !== "string" || !item.name.trim()) {
        errors.push(`Ingredient ${index + 1}: name is required`);
      }

      const qtyNumber = Number(item?.qty);
      if (!Number.isFinite(qtyNumber) || qtyNumber < 0) {
        errors.push(`Ingredient ${index + 1}: quantity must be 0 or more`);
      }

      if (!item?.unit || typeof item.unit !== "string" || !item.unit.trim()) {
        errors.push(`Ingredient ${index + 1}: unit is required`);
      }
    });
  }
  return errors;
};

export { validateRecipePayload };
