import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDashboardSummaryApi } from "../api/dashboard.js";
import StatCard from "../components/StatCard";
import Button from "../components/Button";
import ErrorBox from "../components/ErrorBox";
import { useAuthStore } from "../store/authStore/authContext.js";
import SkeletonCard from "../components/SkeletonCard.jsx"

const RecentRecipeCard = ({ recipe }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg shadow-card border border-gray-100 p-4 flex items-center justify-between gap-4">
      <div>
        <div className="font-semibold text-gray-900">{recipe.name}</div>
        <div className="text-sm text-gray-600 mt-1">
          Servings: {recipe.servings} • Ingredients: {recipe.ingredientsCount}
        </div>
        <div className="text-xs text-gray-500 mt-1">
          Created: {new Date(recipe.createdAt).toLocaleString()}
        </div>
      </div>

      <Button
        variant="ghost"
        onClick={() => navigate(`/recipes/${recipe._id}`)}
      >
        View
      </Button>
    </div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { logout } = useAuthStore();

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageErrors, setPageErrors] = useState([]);

  useEffect(() => {
    async function loadSummary() {
      try {
        const data = await getDashboardSummaryApi();
        setSummary(data);
      } catch (error) {
        console.error(error);
        if (error.status === 401) {
          logout();
          navigate("/login");
          return;
        }

        setPageErrors([error.message || "Failed to load dashboard"]);

        alert("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    loadSummary();
  }, [logout, navigate]);

  if (loading) {
    return (
      <div className="grid gap-4">
        <div className="grid grid-cols-4 gap-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <SkeletonCard className="h-40" />
        <SkeletonCard className="h-40" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <div className="text-sm text-gray-600 mt-1">
            Overview of saved recipes and nutrition activity
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => navigate("/recipes")}>
            View Recipes
          </Button>
          <Button onClick={() => navigate("/create")}>Create Recipe</Button>
        </div>
      </div>

      <div className="h-px bg-gray-200 my-4" />

      {pageErrors.length > 0 && (
        <div className="mb-4">
          <ErrorBox title="Dashboard could not load" errors={pageErrors} />
        </div>
      )}

      <div className="grid grid-cols-4 gap-4">
        <StatCard title="Total Recipes" value={summary?.totalRecipes ?? 0} />
        <StatCard
          title="Total Ingredients Used"
          value={summary?.totalIngredients ?? 0}
        />
        <StatCard
          title="Average Servings"
          value={summary?.averageServings ?? "0.0"}
        />
        <StatCard
          title="Most Used Ingredient"
          value={summary?.mostUsedIngredient?.name || "N/A"}
          sub={
            summary?.mostUsedIngredient
              ? `${summary.mostUsedIngredient.count} uses`
              : "No data yet"
          }
        />
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <section className="col-span-7 bg-white rounded-lg shadow-card border border-gray-100 p-5">
          <div className="text-lg font-semibold text-gray-900">
            Latest Recipe
          </div>

          {!summary?.latestRecipe ? (
            <div className="text-sm text-gray-600 mt-4">
              No recipes saved yet.
            </div>
          ) : (
            <div className="mt-4 border border-gray-100 rounded-lg p-4">
              <div className="font-semibold text-gray-900">
                {summary.latestRecipe.name}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Servings: {summary.latestRecipe.servings}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Ingredients: {summary.latestRecipe.ingredientsCount}
              </div>
              <div className="text-xs text-gray-500 mt-2">
                Created:{" "}
                {new Date(summary.latestRecipe.createdAt).toLocaleString()}
              </div>

              <div className="mt-4">
                <Button
                  variant="ghost"
                  onClick={() =>
                    navigate(`/recipes/${summary.latestRecipe._id}`)
                  }
                >
                  Open Recipe
                </Button>
              </div>
            </div>
          )}
        </section>

        <aside className="col-span-5 bg-white rounded-lg shadow-card border border-gray-100 p-5">
          <div className="text-lg font-semibold text-gray-900">
            Quick Actions
          </div>

          <div className="grid gap-3 mt-4">
            <Button onClick={() => navigate("/create")}>
              Create New Recipe
            </Button>
            <Button variant="ghost" onClick={() => navigate("/recipes")}>
              Browse Saved Recipes
            </Button>
            <Button variant="ghost" onClick={() => navigate("/analysis")}>
              Open Last Analysis
            </Button>
            <Button variant="ghost" onClick={() => navigate("/suggestions")}>
              View Suggestions
            </Button>
          </div>

          <div className="mt-5 text-sm text-gray-600">
            Start from recipe creation, or jump into previously saved work
            without wandering around the UI like a lost intern.
          </div>
        </aside>
      </div>

      <div className="mt-6">
        <div className="text-lg font-semibold text-gray-900 mb-3">
          Recent Recipes
        </div>

        {!summary?.recentRecipes?.length ? (
          <div className="bg-white rounded-lg shadow-card border border-gray-100 p-5 text-sm text-gray-600">
            No recent recipes available.
          </div>
        ) : (
          <div className="grid gap-4">
            {summary.recentRecipes.map((recipe) => (
              <RecentRecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
