import { getRedis } from "../redis.js";

export async function upgradePlan(apiKey) {
  const redis = getRedis();

  await redis.set(`apikey:${apiKey}`, {
    plan: "pro",
    tokenLimit: 100000,
  });

  return { status: "success", plan: "pro" };
}
