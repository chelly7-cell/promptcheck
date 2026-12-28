
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const redis = Redis.fromEnv();

const isDevelopment = process.env.NODE_ENV === "development";

export const ratelimit = new Ratelimit({
  redis,
  limiter: isDevelopment
    ? Ratelimit.slidingWindow(30, "1 h")
    : Ratelimit.slidingWindow(5, "1 h"),
  prefix: "promptcheck:ratelimit",
  analytics: false,
});
