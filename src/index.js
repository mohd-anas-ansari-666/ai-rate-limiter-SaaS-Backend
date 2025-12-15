import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { apiKeyAuth } from "./middleware/apiKey.js";
import { rateLimiter } from "./middleware/rateLimiter.js";
import aiRoutes from "./routes/ai.js";
import adminRoutes from "./routes/admin.js";

const app = express();
app.use(express.json());

app.use("/admin", adminRoutes);
app.use("/api/ai", apiKeyAuth, rateLimiter, aiRoutes);

app.listen(3000, () => {
  console.log("🚀 AI SaaS Backend running on port 3000");
});
