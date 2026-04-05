import { useContext } from "react";
import { RecipeContext } from "./RecipeProvider";

const useRecipeStore = () => {
  const ctx = useContext(RecipeContext);
  if (!ctx)
    throw new Error("useRecipeStore must be used inside <RecipeProvider/>");
  return ctx;
};

export default useRecipeStore;
