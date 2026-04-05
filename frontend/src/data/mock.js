export const mockIngredients = [
  { name: "Paneer", qty: 200, unit: "grams" },
  { name: "Olive Oil", qty: 1, unit: "tbsp" },
  { name: "Spinach", qty: 50, unit: "grams" },
];

export const mockAnalysis = {
  stats: [
    { title: "Calories", value: "420 kcal" },
    { title: "Protein", value: "28 g" },
    { title: "Carbs", value: "18 g" },
    { title: "Fat", value: "22 g" },
  ],
  pie: [
    { name: "Protein", value: 34 },
    { name: "Carbs", value: 18 },
    { name: "Fat", value: 49 },
  ],
  facts: [
    ["Calories", "420 kcal"],
    ["Protein", "28 g"],
    ["Carbs", "18 g"],
    ["Fats", "22 g"],
    ["Fiber", "3 g"],
    ["Sodium", "340 mg"],
  ],
  alerts: ["High in Fat", "High in Sodium"],
};

export const mockRecipes = [
  { title: "High Protein Paneer Bowl", kcal: 420, protein: 28, servings: 2 },
  { title: "Veggie Stir Fry", kcal: 310, protein: 13, servings: 3 },
  { title: "Chicken Salad", kcal: 360, protein: 48, servings: 2 },
];