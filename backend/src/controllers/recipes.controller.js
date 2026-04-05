import mongoose from "mongoose";
import Recipe from "../models/Recipe.model.js";
import { validateRecipePayload } from "../utils/validateRecipe.js";

const getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.json(recipes);
  } catch (error) {
    console.error("Get recipes error:", error);
    return res.status(500).json({ message: "Failed to fetch recipes" });
  }
}

const getRecipeById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid recipe id" });
    }

    const recipe = await Recipe.findOne({ _id: id, userId: req.user.id });

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    return res.json(recipe);
  } catch (error) {
    console.error("Get recipe by id error:", error);
    return res.status(500).json({ message: "Failed to fetch recipe" });
  }
}
 
const createRecipe = async (req, res) =>{
  try {
    const errors = validateRecipePayload(req.body);

    if (errors.length > 0) {
      return res.status(400).json({ message: "Validation failed", errors });
    }

    const { name, servings, ingredients } = req.body;

    const newRecipe = await Recipe.create({
      userId: req.user.id,
      name: name.trim(),
      servings: Number(servings),
      ingredients: ingredients.map((item) => ({
        name: item.name.trim(),
        qty: Number(item.qty),
        unit: item.unit.trim(),
      })),
    });

    return res.status(201).json(newRecipe);
  } catch (error) {
    console.error("Create recipe error:", error);
    return res.status(500).json({ message: "Failed to save recipe" });
  }
}

const updateRecipe = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid recipe id" });
    }

    const errors = validateRecipePayload(req.body);

    if (errors.length > 0) {
      return res.status(400).json({ message: "Validation failed", errors });
    }

    const { name, servings, ingredients } = req.body;

    const updated = await Recipe.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      {
        name: name.trim(),
        servings: Number(servings),
        ingredients: ingredients.map((item) => ({
          name: item.name.trim(),
          qty: Number(item.qty),
          unit: item.unit.trim(),
        })),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    return res.json(updated);
  } catch (error) {
    console.error("Update recipe error:", error);
    return res.status(500).json({ message: "Failed to update recipe" });
  }
}
 
const deleteRecipe = async (req, res) =>{
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid recipe id" });
    }

    const deleted = await Recipe.findOneAndDelete({ _id: id, userId: req.user.id });

    if (!deleted) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    return res.json({ message: "Recipe deleted successfully" });
  } catch (error) {
    console.error("Delete recipe error:", error);
    return res.status(500).json({ message: "Failed to delete recipe" });
  }
}

export {createRecipe, getRecipes, getRecipeById, updateRecipe, deleteRecipe};