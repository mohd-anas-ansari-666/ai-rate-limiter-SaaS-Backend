import { getRedis } from "../redis.js";

// simple token estimator
export function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

export async function chargeTokens(apiKey, tokens, limit) {
  const redis = getRedis();
  const used = await redis.incrby(`usage:${apiKey}:tokens`, tokens);

  if (used > limit) {
    throw new Error("TOKEN_LIMIT_EXCEEDED");
  }

  return used;
}