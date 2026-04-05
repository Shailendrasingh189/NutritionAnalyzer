import dotenv from "dotenv";
import mongoose from "mongoose";
import Recipe from "./models/Recipe.model.js";
import { demoRecipes } from "./data/demoRecipes.js";

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected for seeding");

    await Recipe.deleteMany({});
    console.log("Old recipes deleted");

    await Recipe.insertMany(demoRecipes);
    console.log("Demo recipes inserted successfully");

    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

seed();