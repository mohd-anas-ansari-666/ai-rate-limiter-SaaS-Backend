import { getRedis } from "../redis.js";

export async function recordAnalytics(apiKey, tokens) {
  const redis = getRedis();
  const date = new Date().toISOString().split("T")[0];

  await redis.incr(`usage:${apiKey}:requests`);
  await redis.incrby(`analytics:${date}:tokens`, tokens);
}
