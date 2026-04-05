import { useMemo, useState } from "react";
import Input from "../components/Input";
import Select from "../components/Select";
import Button from "../components/Button";
import ErrorBox from "../components/ErrorBox";
import { useNavigate } from "react-router-dom";
import useRecipeStore from "../store/recipeStore/useRecipeStore";
// import { analyzeRecipeLocal } from "../utils/analizeLocal";
import { analyzeRecipeApi } from "../api/analysis";

const ingredientOptions = [
  "Paneer",
  "Low Fat Paneer",
  "Olive Oil",
  "Spinach",
  "Milk",
  "Rice",
];
const unitOptions = ["grams", "ml", "tbsp", "tsp", "cup"];

const CreateRecipe = () => {
  const navigate = useNavigate();
  const { setRecipe, setAnalysis } = useRecipeStore();

  const [name, setName] = useState("High Protein Paneer Bowl");
  const [servings, setServings] = useState(2);

  const [ingredientName, setIngredientName] = useState("Paneer");
  const [qty, setQty] = useState(200);
  const [unit, setUnit] = useState("grams");

  const [rows, setRows] = useState([
    { name: "Paneer", qty: 200, unit: "grams" },
    { name: "Olive Oil", qty: 1, unit: "tbsp" },
    { name: "Spinach", qty: 50, unit: "grams" },
  ]);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formErrors, setFormErrors] = useState([]);

  const recipe = useMemo(
    () => ({
      name,
      servings: Number(servings || 1),
      ingredients: rows,
    }),
    [name, servings, rows],
  );

  const addIngredient = () => {
    const qtyNumber = Number(qty);

    if (!ingredientName) {
      setFormErrors(["Please select an ingredient"]);
      return;
    }

    if (!Number.isFinite(qtyNumber) || qtyNumber < 0) {
      setFormErrors(["Ingredient quantity must be 0 or more"]);
      return;
    }

    setFormErrors([]);
    setRows([...rows, { name: ingredientName, qty: qtyNumber, unit }]);
  };

  const analyzeNow = async () => {
    try {
      setIsAnalyzing(true);
      setFormErrors([]);
      setRecipe(recipe);
      const analysis = await analyzeRecipeApi(recipe);
      setAnalysis(analysis);
      navigate("/analysis");
    } catch (error) {
      console.error(error);
      setFormErrors(
        error.details?.length
          ? error.details
          : [error.message || "Failed to analyze recipe"],
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="grid sm:grid-cols-12 gap-6">
      {/* Left panel */}
      <section className="col-span-7 bg-white rounded-lg shadow-card border border-gray-100 p-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Create Your Recipe
        </h1>
        <div className="h-px bg-gray-100 my-4" />

        {formErrors.length > 0 && (
          <div className="mb-4">
            <ErrorBox title="Please fix these issues" errors={formErrors} />
          </div>
        )}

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
          <Button onClick={addIngredient} disabled={isAnalyzing}>
            Add Ingredient
          </Button>
          <Button
            variant="ghost"
            onClick={() => setRows([])}
            disabled={isAnalyzing}
          >
            Clear
          </Button>
        </div>

        <div className="mt-6">
          <div className="text-sm font-semibold text-gray-900 mb-2">
            Ingredients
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
                    onClick={() => setRows(rows.filter((_, idx) => idx !== i))}
                    title="Remove"
                    disabled={isAnalyzing}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
            {rows.length === 0 && (
              <div className="px-4 py-6 text-sm text-gray-500">
                No ingredients added.
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
          <Button
            className="w-full"
            onClick={analyzeNow}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? "Analyzing..." : "Analyze Recipe"}
          </Button>
        </div>
      </section>

      {/* Right panel */}
      <aside className="col-span-7 sm:col-span-5">
        <div className="bg-white rounded-lg shadow-card border border-gray-100 p-6">
          <div className="text-lg font-semibold text-gray-900">
            Nutrition Overview
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Estimated per serving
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

          <div className="mt-5 text-xs text-gray-600">
            This preview becomes exact after Analyze. Yes, like real life.
          </div>
        </div>
      </aside>
    </div>
  );
};

export default CreateRecipe;
