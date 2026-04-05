import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Input from "../components/Input";
import Select from "../components/Select";
import Button from "../components/Button";
import { getRecipeByIdApi, updateRecipeApi } from "../api/recipes";
import { analyzeRecipeApi } from "../api/analysis";
import useRecipeStore from "../store/recipeStore/useRecipeStore";

const ingredientOptions = [
  "Paneer",
  "Low Fat Paneer",
  "Olive Oil",
  "Spinach",
  "Milk",
  "Rice",
];
const unitOptions = ["grams", "ml", "tbsp", "tsp", "cup"];

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setRecipe, setAnalysis } = useRecipeStore();

  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [servings, setServings] = useState(1);

  const [ingredientName, setIngredientName] = useState("Paneer");
  const [qty, setQty] = useState(100);
  const [unit, setUnit] = useState("grams");

  const [rows, setRows] = useState([]);

  useEffect(() => {
    async function loadRecipe() {
      try {
        const data = await getRecipeByIdApi(id);
        setName(data.name || "");
        setServings(data.servings || 1);
        setRows(data.ingredients || []);
      } catch (error) {
        console.error(error);
        alert("Failed to load recipe for editing");
      } finally {
        setLoading(false);
      }
    }

    loadRecipe();
  }, [id]);

  const recipe = useMemo(
    () => ({
      name,
      servings: Number(servings || 1),
      ingredients: rows,
    }),
    [name, servings, rows],
  );

  function addIngredient() {
    if (!ingredientName) return;
    setRows((prev) => [
      ...prev,
      { name: ingredientName, qty: Number(qty || 0), unit },
    ]);
  }

  async function handleUpdate() {
    try {
      await updateRecipeApi(id, recipe);
      navigate(`/recipes/${id}`);
    } catch (error) {
      console.error(error);
      alert("Failed to update recipe");
    }
  }

  async function handleAnalyzeUpdatedRecipe() {
    try {
      await updateRecipeApi(id, recipe);
      setRecipe(recipe);
      const analysis = await analyzeRecipeApi(recipe);
      setAnalysis(analysis);
      navigate("/analysis");
    } catch (error) {
      console.error(error);
      alert("Failed to analyze updated recipe");
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-card border border-gray-100 p-6 text-sm text-gray-600">
        Loading recipe editor...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-7 bg-white rounded-lg shadow-card border border-gray-100 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Edit Recipe
            </h1>
            <div className="text-sm text-gray-600 mt-1">
              Update ingredients and save changes
            </div>
          </div>

          <Button variant="ghost" onClick={() => navigate(`/recipes/${id}`)}>
            Cancel
          </Button>
        </div>

        <div className="h-px bg-gray-100 my-4" />

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-8">
            <Input
              label="Recipe Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="col-span-4">
            <Input
              label="Servings"
              type="number"
              min={1}
              value={servings}
              onChange={(e) => setServings(e.target.value)}
            />
          </div>

          <div className="col-span-5">
            <Select
              label="Ingredient"
              value={ingredientName}
              onChange={(e) => setIngredientName(e.target.value)}
            >
              {ingredientOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </Select>
          </div>

          <div className="col-span-3">
            <Input
              label="Quantity"
              type="number"
              min={0}
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
          </div>

          <div className="col-span-4">
            <Select
              label="Unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            >
              {unitOptions.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <Button onClick={addIngredient}>Add Ingredient</Button>
          <Button variant="ghost" onClick={() => setRows([])}>
            Clear All
          </Button>
        </div>

        <div className="mt-6">
          <div className="text-sm font-semibold text-gray-900 mb-2">
            Current Ingredients
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="grid grid-cols-12 bg-gray-50 text-xs text-gray-600 px-4 py-2">
              <div className="col-span-6">Ingredient</div>
              <div className="col-span-3">Qty</div>
              <div className="col-span-2">Unit</div>
              <div className="col-span-1 text-right">Remove</div>
            </div>

            {rows.map((r, i) => (
              <div
                key={i}
                className="grid grid-cols-12 px-4 py-3 border-t border-gray-100 text-sm"
              >
                <div className="col-span-6 font-medium text-gray-900">
                  {r.name}
                </div>
                <div className="col-span-3 text-gray-700">{r.qty}</div>
                <div className="col-span-2 text-gray-700">{r.unit}</div>
                <div className="col-span-1 text-right">
                  <button
                    className="text-red-500 hover:text-red-600"
                    onClick={() =>
                      setRows((prev) => prev.filter((_, idx) => idx !== i))
                    }
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}

            {rows.length === 0 && (
              <div className="px-4 py-6 text-sm text-gray-500">
                No ingredients available.
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex gap-3 justify-end">
          <Button variant="ghost" onClick={handleUpdate}>
            Save Changes
          </Button>
          <Button onClick={handleAnalyzeUpdatedRecipe}>Save & Analyze</Button>
        </div>
      </section>

      <aside className="col-span-5 bg-white rounded-lg shadow-card border border-gray-100 p-6">
        <div className="text-lg font-semibold text-gray-900">
          Editor Summary
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="rounded-lg border border-gray-100 p-3 text-center">
            <div className="text-xs text-gray-500">Recipe</div>
            <div className="text-sm font-semibold truncate">
              {name || "Untitled"}
            </div>
          </div>

          <div className="rounded-lg border border-gray-100 p-3 text-center">
            <div className="text-xs text-gray-500">Servings</div>
            <div className="text-lg font-semibold">{servings || 1}</div>
          </div>

          <div className="rounded-lg border border-gray-100 p-3 text-center">
            <div className="text-xs text-gray-500">Items</div>
            <div className="text-lg font-semibold">{rows.length}</div>
          </div>
        </div>

        <div className="mt-5 text-sm text-gray-600">
          Save to update the recipe only. Save & Analyze updates it and sends it
          for fresh nutrition analysis.
        </div>
      </aside>
    </div>
  );
}
