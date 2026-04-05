import { apiFetch } from "./client";

const analyzeRecipeApi = (recipe) => {
  return apiFetch("/analyze", {
    method: "POST",
    body: JSON.stringify(recipe),
    // body:recipe,
  });
};

export { analyzeRecipeApi };
