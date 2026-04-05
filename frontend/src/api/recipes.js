import { apiFetch } from "./client";

export function getRecipesApi() {
  return apiFetch("/recipes");
}

export function getRecipeByIdApi(id) {
  return apiFetch(`/recipes/${id}`);
}

export function createRecipeApi(recipe) {
  return apiFetch("/recipes", {
    method: "POST",
    // body: recipe,
    body: JSON.stringify(recipe),
  });
}

export function updateRecipeApi(id, recipe) {
  return apiFetch(`/recipes/${id}`, {
    method: "PUT",
    // body: recipe,
    body: JSON.stringify(recipe),
  });
}

export function deleteRecipeApi(id) {
  return apiFetch(`/recipes/${id}`, {
    method: "DELETE",
  });
}