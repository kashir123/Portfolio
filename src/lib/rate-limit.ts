import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Sliding-window rate limiter: 3 contact requests per IP per 10 minutes.
 *
 * Degradation: if Upstash env vars are missing (e.g. local dev), we return
 * a permissive limiter instead of failing the build. NEVER ship to prod
 * without these set — that would be unbounded.
 */

type RateLimitResult = {
  success: boolean;
  remaining: number;
  reset: number; // unix ms
};

let limiter: Ratelimit | null = null;

function getLimiter(): Ratelimit | null {
  if (limiter) return limiter;

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  limiter = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(3, "10 m"),
    analytics: true,
    prefix: "rl:contact",
  });
  return limiter;
}

export async function checkRateLimit(
  identifier: string,
): Promise<RateLimitResult> {
  const rl = getLimiter();
  if (!rl) {
    // Dev fallback — log loudly so this is never accidentally shipped.
    if (process.env.NODE_ENV === "production") {
      console.warn(
        JSON.stringify({
          level: "warn",
          event: "rate_limit_disabled_in_production",
          msg: "Upstash env vars missing — requests are not rate-limited",
        }),
      );
    }
    return { success: true, remaining: 999, reset: Date.now() + 600_000 };
  }

  const { success, remaining, reset } = await rl.limit(identifier);
  return { success, remaining, reset };
}
