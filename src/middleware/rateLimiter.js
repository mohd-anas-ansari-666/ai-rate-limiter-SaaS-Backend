import { getRedis } from "../redis.js";

export async function rateLimiter(req, res, next) {
  const redis = getRedis();
  const { plan } = req.user;

  const LIMIT = plan === "pro" ? 60 : 5;
  const WINDOW = 60;

  const key = `rate:${req.apiKey}`;
  const count = await redis.incr(key);

  if (count === 1) {
    await redis.expire(key, WINDOW);
  }

  if (count > LIMIT) {
    return res.status(429).json({ error: "Rate limit exceeded" });
  }

  next();
}
