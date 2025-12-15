import express from "express";
import { estimateTokens, chargeTokens } from "../services/billing.js";
import { recordAnalytics } from "../services/analytics.js";
import { runLLM } from "../services/llm.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { prompt } = req.body;
  const { tokenLimit } = req.user;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt required" });
  }

  try {
    const tokens = estimateTokens(prompt);
    await chargeTokens(req.apiKey, tokens, tokenLimit);

    const response = await runLLM(prompt);
    await recordAnalytics(req.apiKey, tokens);

    res.json({
      response,
      tokensUsed: tokens,
    });
  } catch (err) {
    if (err.message === "TOKEN_LIMIT_EXCEEDED") {
      return res.status(402).json({ error: "Token quota exceeded" });
    }
    res.status(500).json({ error: "AI error" });
  }
});

export default router;
