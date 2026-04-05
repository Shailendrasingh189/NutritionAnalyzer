import { Router } from "express";
import { analyzeRecipeController } from "../controllers/analysis.controller.js";

const router = Router();

router.post("/", analyzeRecipeController);

export default router;