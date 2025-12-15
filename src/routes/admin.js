import express from "express";
import crypto from "crypto";
import { getRedis } from "../redis.js";
import { upgradePlan } from "../services/payments.js";

const router = express.Router();

// create api key
router.post("/create-key", async (_, res) => {
  const apiKey = crypto.randomBytes(16).toString("hex");
  const redis = getRedis();

  await redis.set(`apikey:${apiKey}`, {
    plan: "free",
    tokenLimit: 5000,
  });

  res.json({ apiKey, plan: "free" });
});

// simulate payment
router.post("/upgrade", async (req, res) => {
  const { apiKey } = req.body;
  const result = await upgradePlan(apiKey);
  res.json(result);
});

export default router;
