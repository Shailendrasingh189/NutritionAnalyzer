import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRecipesApi, deleteRecipeApi } from "../api/recipes";
import Button from "../components/Button";
import ConfirmModal from "../components/ConfirmModel";
import { useToastStore } from "../store/toastStore/toastContext.js";

const RecipeRow = ({ r, onDelete, deletingId }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg shadow-card border border-gray-100 p-4 flex items-center gap-4">
      <div className="w-28 h-20 rounded-md bg-gray-100 border border-gray-200 flex items-center justify-center text-xs text-gray-500">
        Recipe
      </div>

      <div className="flex-1">
        <div className="font-semibold text-gray-900">{r.name}</div>

        <div className="text-sm text-gray-600 mt-1">
          Servings: {r.servings} • Ingredients: {r.ingredients?.length || 0}
        </div>

        <div className="text-xs text-gray-500 mt-1">
          Created: {new Date(r.createdAt).toLocaleString()}
        </div>

        <div className="flex gap-2 mt-3">
          <Button
            className="h-9"
            variant="primary"
            onClick={() => navigate(`/recipes/${r._id}`)}
          >
            View
          </Button>

          <Button
            className="h-9"
            variant="ghost"
            onClick={() => navigate(`/recipes/${r._id}/edit`)}
          >
            Edit
          </Button>

          <Button
            className="h-9"
            variant="ghost"
            onClick={() => onDelete(r._id)}
            disabled={deletingId === r._id}
          >
            {deletingId === r._id ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>

      <div className="w-40 h-20 rounded-md bg-gray-100 border border-gray-200 flex items-center justify-center text-xs text-gray-500">
        Summary
      </div>
    </div>
  );
};

const MyRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [servingsFilter, setServingsFilter] = useState("all");
  const [ingredientFilter, setIngredientFilter] = useState("all");
  const [deletingId, setDeletingnId] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const { showSuccess, showError } = useToastStore();

  const loadRecipes = async () => {
    try {
      setLoading(true);
      const data = await getRecipesApi();
      setRecipes(data);
    } catch (error) {
      console.error(error);
      showError(error.message || "Failed to load recipes");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!deleteTargetId) return;

    try {
      setDeletingnId(deleteTargetId);
      await deleteRecipeApi(deleteTargetId);
      setRecipes((prev) => prev.filter((r) => r._id !== deleteTargetId));
      showSuccess("Recipe delete successfully");

      setDeleteTargetId(null);
    } catch (error) {
      console.error(error);
      showError(error.message || "Failed to delete recipe");
    } finally {
      setDeletingnId(null);
    }
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  const filteredRecipes = useMemo(() => {
    let list = [...recipes];

    // Search
    if (search.trim()) {
      const query = search.trim().toLowerCase();
      list = list.filter((r) => r.name?.toLowerCase().includes(query));
    }

    // Filter by servings
    if (servingsFilter !== "all") {
      if (servingsFilter === "1") {
        list = list.filter((r) => Number(r.servings) === 1);
      } else if (servingsFilter === "2-3") {
        list = list.filter(
          (r) => Number(r.servings) >= 2 && Number(r.servings) <= 3,
        );
      } else if (servingsFilter === "4+") {
        list = list.filter((r) => Number(r.servings) >= 4);
      }
    }

    // Filter by ingredient count
    if (ingredientFilter !== "all") {
      if (ingredientFilter === "1-3") {
        list = list.filter(
          (r) =>
            (r.ingredients?.length || 0) >= 1 &&
            (r.ingredients?.length || 0) <= 3,
        );
      } else if (ingredientFilter === "4-6") {
        list = list.filter(
          (r) =>
            (r.ingredients?.length || 0) >= 4 &&
            (r.ingredients?.length || 0) <= 6,
        );
      } else if (ingredientFilter === "7+") {
        list = list.filter((r) => (r.ingredients?.length || 0) >= 7);
      }
    }

    // Sort
    if (sortBy === "newest") {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === "oldest") {
      list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === "name-asc") {
      list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    } else if (sortBy === "name-desc") {
      list.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
    }

    return list;
  }, [recipes, search, sortBy, servingsFilter, ingredientFilter]);

  const resetFilters = () => {
    setSearch("");
    setSortBy("newest");
    setServingsFilter("all");
    setIngredientFilter("all");
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            My Saved Recipes
          </h1>
          <div className="text-sm text-gray-600 mt-1">
            Search, sort, and filter saved recipes
          </div>
        </div>

        <div className="text-sm text-gray-600 bg-white border border-gray-200 rounded-lg px-4 py-2 shadow-card">
          Total Recipes:{" "}
          <span className="font-semibold text-gray-900">{recipes.length}</span>
        </div>
      </div>

      <div className="h-px bg-gray-200 my-4" />

      <div className="bg-white rounded-lg shadow-card border border-gray-100 p-4 mb-5">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-4">
            <label className="block">
              <div className="text-xs text-gray-600 mb-1">Search Recipe</div>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by recipe name..."
                className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500/30"
              />
            </label>
          </div>

          <div className="col-span-3">
            <label className="block">
              <div className="text-xs text-gray-600 mb-1">Sort By</div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name-asc">Name A-Z</option>
                <option value="name-desc">Name Z-A</option>
              </select>
            </label>
          </div>

          <div className="col-span-2">
            <label className="block">
              <div className="text-xs text-gray-600 mb-1">Servings</div>
              <select
                value={servingsFilter}
                onChange={(e) => setServingsFilter(e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
              >
                <option value="all">All</option>
                <option value="1">1</option>
                <option value="2-3">2 to 3</option>
                <option value="4+">4+</option>
              </select>
            </label>
          </div>

          <div className="col-span-2">
            <label className="block">
              <div className="text-xs text-gray-600 mb-1">Ingredients</div>
              <select
                value={ingredientFilter}
                onChange={(e) => setIngredientFilter(e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
              >
                <option value="all">All</option>
                <option value="1-3">1 to 3</option>
                <option value="4-6">4 to 6</option>
                <option value="7+">7+</option>
              </select>
            </label>
          </div>

          <div className="col-span-1 flex items-end">
            <Button variant="ghost" className="w-full" onClick={resetFilters}>
              Reset
            </Button>
          </div>
        </div>
      </div>

      <div className="mb-4 text-sm text-gray-600">
        Showing{" "}
        <span className="font-semibold text-gray-900">
          {filteredRecipes.length}
        </span>{" "}
        of <span className="font-semibold text-gray-900">{recipes.length}</span>{" "}
        recipes
      </div>

      {loading ? (
        <div className="bg-white rounded-lg shadow-card border border-gray-100 p-6 text-sm text-gray-600">
          Loading recipes...
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="bg-white rounded-lg shadow-card border border-gray-100 p-6 text-sm text-gray-600">
          No recipes matched your search or filters.
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredRecipes.map((r) => (
            <RecipeRow
              key={r._id}
              r={r}
              onDelete={setDeleteTargetId}
              deletingId={deletingId}
            />
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTargetId)}
        title="Delete Recipe"
        message="This recipe will be permanently removed from your account."
        confirmText="Delete"
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setDeleteTargetId(null)}
        loading={Boolean(deleteTargetId && deletingId === deleteTargetId)}
      />
    </div>
  );
};

export default MyRecipes;
