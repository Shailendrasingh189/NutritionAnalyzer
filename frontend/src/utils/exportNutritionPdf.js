import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const exportNutritionPdf = ({ recipe, analysis }) => {
  if (!recipe || !analysis) {
    throw new Error("Recipe and analysis data are required");
  }

  const doc = new jsPDF();

  // Header
  doc.setFontSize(18);
  doc.setTextColor(34, 34, 34);
  doc.text("Nutrition Analysis Report", 14, 18);

  doc.setFontSize(11);
  doc.setTextColor(90, 90, 90);
  doc.text(`Recipe: ${recipe.name || "Untitled Recipe"}`, 14, 28);
  doc.text(`Servings: ${recipe.servings || 1}`, 14, 35);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 42);

  // Summary Stats
  doc.setFontSize(13);
  doc.setTextColor(20, 20, 20);
  doc.text("Summary", 14, 54);

  const statsRows = (analysis.stats || []).map((item) => [
    item.title,
    item.value,
  ]);

  autoTable(doc, {
    startY: 58,
    head: [["Metric", "Value"]],
    body: statsRows,
    theme: "grid",
    headStyles: {
      fillColor: [47, 125, 50],
      textColor: 255,
    },
    styles: {
      fontSize: 10,
    },
  });

  // Nutrition Facts
  const factsStartY = doc.lastAutoTable.finalY + 10;
  doc.setFontSize(13);
  doc.text("Nutrition Facts", 14, factsStartY);

  autoTable(doc, {
    startY: factsStartY + 4,
    head: [["Nutrient", "Amount"]],
    body: analysis.facts || [],
    theme: "grid",
    headStyles: {
      fillColor: [47, 125, 50],
      textColor: 255,
    },
    styles: {
      fontSize: 10,
    },
  });

  // Ingredients
  const ingredientsStartY = doc.lastAutoTable.finalY + 10;
  doc.setFontSize(13);
  doc.text("Ingredients", 14, ingredientsStartY);

  const ingredientRows = (recipe.ingredients || []).map((ing) => [
    ing.name,
    String(ing.qty),
    ing.unit,
  ]);

  autoTable(doc, {
    startY: ingredientsStartY + 4,
    head: [["Ingredient", "Quantity", "Unit"]],
    body: ingredientRows,
    theme: "grid",
    headStyles: {
      fillColor: [47, 125, 50],
      textColor: 255,
    },
    styles: {
      fontSize: 10,
    },
  });

  // Alerts
  const alertsStartY = doc.lastAutoTable.finalY + 10;
  doc.setFontSize(13);
  doc.text("Alerts", 14, alertsStartY);

  const alerts = analysis.alerts?.length
    ? analysis.alerts.map((a) => [a])
    : [["No alerts found"]];

  autoTable(doc, {
    startY: alertsStartY + 4,
    head: [["Health Warnings"]],
    body: alerts,
    theme: "grid",
    headStyles: {
      fillColor: [220, 53, 69],
      textColor: 255,
    },
    styles: {
      fontSize: 10,
    },
  });

  // Footer
  const finalY = doc.lastAutoTable.finalY + 12;
  doc.setFontSize(10);
  doc.setTextColor(110, 110, 110);
  doc.text(
    "This report is generated for educational/demo purposes and may not be medically exact.",
    14,
    finalY,
  );

  const safeName = (recipe.name || "nutrition-report")
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

  doc.save(`${safeName}-nutrition-report.pdf`);
};

export { exportNutritionPdf };
