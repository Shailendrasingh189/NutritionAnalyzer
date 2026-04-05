import { createContext, useMemo, useReducer } from "react";

const RecipeContext = createContext(null);

const initialState = {
  recipe: {
    name: "",
    servings: 1,
    ingredients: [{ name: "Paneer", qty: 200, unit: "grams" }],
  },
  analysis: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_RECIPE":
      return { ...state, recipe: action.payload };
    case "SET_ANALYSIS":
      return { ...state, analysis: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
};

const RecipeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(
    () => ({
      state,
      setRecipe: (recipe) => dispatch({ type: "SET_RECIPE", payload: recipe }),
      setAnalysis: (analysis) =>
        dispatch({ type: "SET_ANALYSIS", payload: analysis }),
      resetAll: () => dispatch({ type: "RESET" }),
    }),
    [state],
  );
  return (
    <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>
  );
};

export { RecipeProvider, RecipeContext };
