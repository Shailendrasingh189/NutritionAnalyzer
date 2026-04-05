import StatCard from "../components/StatCard";
import MacroPie from "../components/MacroPie";
import AlertChips from "../components/AlertChips";
import Button from "../components/Button";
import { exportNutritionPdf } from "../utils/exportNutritionPdf";
import { createRecipeApi } from "../api/recipes";
import { Navigate, useNavigate } from "react-router-dom";
import useRecipeStore from "../store/recipeStore/useRecipeStore";
import { useState } from "react";
import { useToastStore } from "../store/toastStore/toastContext.js";

const NutritionAnalysis = () => {
  const navigate = useNavigate();
  const { state } = useRecipeStore();

  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const { showSuccess, showError } = useToastStore();

  if (!state.analysis) {
    return <Navigate to="/create" replace />;
  }

  const a = state.analysis;

  const saveRecipe = async () => {
    try {
      setIsSaving(true);
      await createRecipeApi(state.recipe);
      showSuccess("Recipe saved successfully");
      navigate("/recipes");
    } catch (error) {
      console.error(error);
      showError(error.message || "Failed to save recipe");
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportPdf = () => {
    try {
      setIsExporting(true);
      exportNutritionPdf({ recipe: state.recipe, analysis: state.analysis });
      showSuccess("PDF exported successfully")
    } catch (error) {
      console.error(error);
      showError("Failed to export PDF");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Nutrition Analysis
          </h1>
          <div className="text-sm text-gray-600 mt-1">
            Recipe:{" "}
            <span className="font-semibold text-gray-900">
              {state.recipe.name || "Untitled"}
            </span>{" "}
            • Servings:{" "}
            <span className="font-semibold text-gray-900">
              {" "}
              {state.recipe.servings}
            </span>
          </div>
        </div>
        <Button variant="ghost" onClick={() => navigate("/create")}>
          Edit Recipe
        </Button>
      </div>

      <div className="h-px bg-gray-200 my-4" />

      <div className="grid grid-cols-4 gap-4">
        {a.stats.map((s) => (
          <StatCard key={s.title} title={s.title} value={s.value} />
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-8">
          <MacroPie data={a.pie} />
        </div>

        <div className="col-span-4 bg-white rounded-lg shadow-card border border-gray-100 p-4">
          <div className="text-sm font-semibold text-gray-900 mb-3">
            Nutrition Facts
          </div>
          <div className="divide-y divide-gray-100 border border-gray-100 rounded-lg overflow-hidden">
            {a.facts.map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between px-3 py-2 text-sm"
              >
                <div className="text-gray-700">{k}</div>
                <div className="font-medium text-gray-900">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg shadow-card border border-gray-100 p-4">
        <div className="text-sm font-semibold text-gray-900 mb-3">
          Current Ingredients
        </div>

        <div className="border border-gray-100 rounded-lg overflow-hidden">
          <div className="grid grid-cols-12 bg-gray-50 text-xs text-gray-600 px-3 py-2">
            <div className="col-span-6">Ingredient</div>
            <div className="col-span-3">Qty</div>
            <div className="col-span-3">Unit</div>
          </div>

          {state.recipe.ingredients.map((ing, idx) => (
            <div
              key={`${ing.name}-${idx}`}
              className="grid grid-cols-12 px-3 py-2 border-t border-gray-100 text-sm"
            >
              <div className="col-span-6 font-medium text-gray-900">
                {ing.name}
              </div>
              <div className="col-span-3 text-gray-700">{ing.qty}</div>
              <div className="col-span-3 text-gray-700">{ing.unit}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <AlertChips items={a.alerts} />
      </div>

      <div className="mt-5 flex gap-3 justify-end">
        <Button variant="ghost" onClick={() => navigate("/suggestions")}>
          Improve Recipe
        </Button>
        <Button
          variant="ghost"
          onClick={handleExportPdf}
          disabled={isExporting}
        >
          {isExporting ? "Exporting..." : "Export Label"}
        </Button>
        <Button onClick={saveRecipe} disabled={isSaving}>
           {isExporting ? "Saving..." : "Save Recipe"}
        </Button>
      </div>
    </div>
  );
};

export default NutritionAnalysis;
