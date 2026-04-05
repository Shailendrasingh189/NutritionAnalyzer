import Button from "../components/Button";
import { Navigate, useNavigate } from "react-router-dom";
import useRecipeStore from "../store/recipeStore/useRecipeStore";
import applySuggestionToRecipe from "../utils/applySuggestion";
import { analyzeRecipeApi } from "../api/analysis";

const SuggestionCard = ({ s, onApply }) => {
  return (
    <div className="bg-white rounded-lg shadow-card border border-gray-100 p-5">
      <div className="text-lg font-semibold text-gray-900">{s.title}</div>
      <div className="mt-3 text-sm">
        <div className="text-gray-600">Replace</div>
        <div className="font-semibold text-gray-900">{s.from}</div>
      </div>
      <div className="mt-3 text-sm">
        <div className="text-gray-600">With</div>
        <div className="font-semibold text-gray-900">{s.to}</div>
      </div>
      <div className="mt-3 text-sm text-green-700">{s.benefit}</div>
      <Button className="w-full mt-4" onClick={() => onApply(s)}>
        Apply Suggestion
      </Button>
    </div>
  );
};

const HealthySuggestions = () => {
  const navigate = useNavigate();
  const { state, setRecipe, setAnalysis } = useRecipeStore();

  if (!state.analysis) return <Navigate to="/create" replace />;

  const suggestions = state.analysis.suggestions || [];

  async function handleApplySuggestion(suggestion) {
    try {
      const updatedRecipe = applySuggestionToRecipe(state.recipe, suggestion);
      setRecipe(updatedRecipe);

      const updatedAnalysis = await analyzeRecipeApi(updatedRecipe);
      setAnalysis(updatedAnalysis);

      navigate("/analysis");
    } catch (error) {
      console.error(error);
      alert("Failed to apply suggestion");
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">
        Healthy Suggestions
      </h1>
      <Button variant="ghost" onClick={() => navigate("/analysis")}>
        Back to Analysis
      </Button>

      <div className="h-px bg-gray-200 my-4" />

      {suggestions.length === 0 ? (
        <div className="bg-white rounded-lg shadow-card border border-gray-100 p-6 text-sm text-gray-600">
          No suggestions found. Either it’s already decent… or our demo engine
          is lazy.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-12 gap-6">
            {suggestions.map((s, idx) => (
              <div key={idx} className="col-span-6">
                <SuggestionCard s={s} onApply={handleApplySuggestion} />
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <Button variant="ghost" className="px-8">
              Recalculate Nutrition
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default HealthySuggestions;
