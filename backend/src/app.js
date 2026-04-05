import express from "express";
import cors from "cors";
import analysisRoutes from "./routes/analysis.routes.js";
import recipesRoutes from "./routes/recipes.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Server is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/analyze", analysisRoutes);
app.use("/api/recipes", recipesRoutes);
app.use("/api/dashboard", dashboardRoutes);

export default app;
