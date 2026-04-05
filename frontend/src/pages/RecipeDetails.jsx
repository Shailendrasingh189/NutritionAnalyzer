import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getRecipeByIdApi, deleteRecipeApi } from "../api/recipes";
import Button from "../components/Button";

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRecipe() {
      try {
        const data = await getRecipeByIdApi(id);
        setRecipe(data);
      } catch (error) {
        console.error(error);
        alert("Failed to load recipe");
      } finally {
        setLoading(false);
      }
    }

    loadRecipe();
  }, [id]);

  async function handleDelete() {
    try {
      await deleteRecipeApi(id);
      navigate("/recipes");
    } catch (error) {
      console.error(error);
      alert("Failed to delete recipe");
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-card border border-gray-100 p-6 text-sm text-gray-600">
        Loading recipe details...
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="bg-white rounded-lg shadow-card border border-gray-100 p-6 text-sm text-gray-600">
        Recipe not found.
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{recipe.name}</h1>
          <div className="text-sm text-gray-600 mt-1">
            Servings: {recipe.servings}
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => navigate("/recipes")}>
            Back
          </Button>
          <Button variant="ghost" onClick={() => navigate(`/recipes/${recipe._id}/edit`)}>
            Edit
          </Button>
          <Button onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>

      <div className="h-px bg-gray-200 my-4" />

      <div className="grid grid-cols-12 gap-6">
        <section className="col-span-7 bg-white rounded-lg shadow-card border border-gray-100 p-6">
          <div className="text-lg font-semibold text-gray-900">Ingredients</div>
          <div className="mt-4 border border-gray-200 rounded-lg overflow-hidden">
            <div className="grid grid-cols-12 bg-gray-50 text-xs text-gray-600 px-4 py-2">
              <div className="col-span-6">Ingredient</div>
              <div className="col-span-3">Qty</div>
              <div className="col-span-3">Unit</div>
            </div>

            {recipe.ingredients.map((item, i) => (
              <div
                key={`${item.name}-${i}`}
                className="grid grid-cols-12 px-4 py-3 border-t border-gray-100 text-sm"
              >
                <div className="col-span-6 font-medium text-gray-900">{item.name}</div>
                <div className="col-span-3 text-gray-700">{item.qty}</div>
                <div className="col-span-3 text-gray-700">{item.unit}</div>
              </div>
            ))}
          </div>
        </section>

        <aside className="col-span-5 bg-white rounded-lg shadow-card border border-gray-100 p-6">
          <div className="text-lg font-semibold text-gray-900">Recipe Summary</div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="rounded-lg border border-gray-100 p-4">
              <div className="text-xs text-gray-500">Recipe Name</div>
              <div className="text-sm font-semibold text-gray-900 mt-1">{recipe.name}</div>
            </div>

            <div className="rounded-lg border border-gray-100 p-4">
              <div className="text-xs text-gray-500">Servings</div>
              <div className="text-sm font-semibold text-gray-900 mt-1">{recipe.servings}</div>
            </div>

            <div className="rounded-lg border border-gray-100 p-4 col-span-2">
              <div className="text-xs text-gray-500">Ingredient Count</div>
              <div className="text-sm font-semibold text-gray-900 mt-1">
                {recipe.ingredients.length}
              </div>
            </div>
          </div>

          <div className="mt-5 text-sm text-gray-600">
            You can analyze this recipe again later, or edit ingredient values to improve nutrition results.
          </div>
        </aside>
      </div>
    </div>
  );
}