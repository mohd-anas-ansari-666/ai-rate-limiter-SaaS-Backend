import { getRedis } from "../redis.js";

export async function apiKeyAuth(req, res, next) {
  const apiKey = req.headers.authorization;

  if (!apiKey) {
    return res.status(401).json({ error: "API key missing" });
  }

  const redis = getRedis();
  const user = await redis.get(`apikey:${apiKey}`);

  if (!user) {
    return res.status(403).json({ error: "Invalid API key" });
  }

  req.user = user;
  req.apiKey = apiKey;
  next();
}
