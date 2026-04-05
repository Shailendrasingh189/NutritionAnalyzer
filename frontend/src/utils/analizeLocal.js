
const perUnit = {
  Paneer: { kcalPer100g: 265, protein: 18, carbs: 2, fat: 20, sodium: 20 },
  "Olive Oil": { kcalPer100g: 884, protein: 0, carbs: 0, fat: 100, sodium: 2 },
  Spinach: { kcalPer100g: 23, protein: 3, carbs: 4, fat: 0.4, sodium: 79 },
  Milk: { kcalPer100g: 60, protein: 3.2, carbs: 5, fat: 3.3, sodium: 43 },
  Rice: { kcalPer100g: 130, protein: 2.7, carbs: 28, fat: 0.3, sodium: 1 },
};

// basic unit conversions to grams (approx for demo)
function toGrams(qty, unit) {
  const u = (unit || "").toLowerCase();
  if (u === "grams" || u === "g") return qty;
  if (u === "ml") return qty; // treating ml as grams for demo
  if (u === "tbsp") return qty * 13.5; // oil-ish average
  if (u === "tsp") return qty * 4.5;
  if (u === "cup") return qty * 240;
  return qty;
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

export function analyzeRecipeLocal(recipe) {
  const servings = Math.max(1, Number(recipe.servings || 1));
  let total = { kcal: 0, protein: 0, carbs: 0, fat: 0, sodium: 0 };

  for (const ing of recipe.ingredients || []) {
    const db = perUnit[ing.name] || null;
    const grams = toGrams(Number(ing.qty || 0), ing.unit);

    if (!db) continue;

    const factor = grams / 100;
    total.kcal += db.kcalPer100g * factor;
    total.protein += db.protein * factor;
    total.carbs += db.carbs * factor;
    total.fat += db.fat * factor;
    total.sodium += db.sodium * factor;
  }

  const perServing = {
    kcal: total.kcal / servings,
    protein: total.protein / servings,
    carbs: total.carbs / servings,
    fat: total.fat / servings,
    sodium: total.sodium / servings,
  };

  // warnings
  const alerts = [];
  if (perServing.fat > 18) alerts.push("High in Fat");
  if (perServing.sodium > 400) alerts.push("High in Sodium");
  if (perServing.kcal > 600) alerts.push("High Calories");

  // simple suggestions
  const suggestions = [];
  const hasOil = (recipe.ingredients || []).some((i) => i.name === "Olive Oil" && Number(i.qty) > 0);
  if (hasOil) {
    suggestions.push({
      title: "Oil Optimization",
      from: "1 tbsp Olive Oil",
      to: "1 tsp Olive Oil",
      benefit: "Cuts calories and reduces fat significantly",
    });
  }
  const hasPaneer = (recipe.ingredients || []).some((i) => i.name === "Paneer");
  if (hasPaneer) {
    suggestions.push({
      title: "Low Fat Swap",
      from: "Paneer",
      to: "Low Fat Paneer",
      benefit: "Lower fat, better protein ratio",
    });
  }

  // chart data
  const pie = [
    { name: "Protein", value: Math.max(0, round1(perServing.protein)) },
    { name: "Carbs", value: Math.max(0, round1(perServing.carbs)) },
    { name: "Fat", value: Math.max(0, round1(perServing.fat)) },
  ];

  // facts table
  const facts = [
    ["Calories", `${round1(perServing.kcal)} kcal`],
    ["Protein", `${round1(perServing.protein)} g`],
    ["Carbs", `${round1(perServing.carbs)} g`],
    ["Fats", `${round1(perServing.fat)} g`],
    ["Sodium", `${round1(perServing.sodium)} mg`],
  ];

  const stats = [
    { title: "Calories", value: `${round1(perServing.kcal)} kcal` },
    { title: "Protein", value: `${round1(perServing.protein)} g` },
    { title: "Carbs", value: `${round1(perServing.carbs)} g` },
    { title: "Fat", value: `${round1(perServing.fat)} g` },
  ];

  return { stats, pie, facts, alerts, suggestions };
}