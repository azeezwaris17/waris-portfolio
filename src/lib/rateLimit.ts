/**
 * Minimal fixed-window rate limiter held in memory.
 *
 * Limits: state is per server instance, so on serverless platforms it slows
 * down casual abuse but is not a hard guarantee. For strict limits, back this
 * with a shared store (for example Upstash Redis) or use a CAPTCHA.
 */

type Entry = { count: number; resetAt: number };

export type RateLimitOptions = { limit: number; windowMs: number };
export type RateLimitResult = { ok: boolean; remaining: number; retryAfterSec: number };

const store = new Map<string, Entry>();

export function rateLimit(
  key: string,
  { limit, windowMs }: RateLimitOptions,
  now: number = Date.now(),
): RateLimitResult {
  if (store.size > 1000) {
    for (const [k, v] of store) if (v.resetAt <= now) store.delete(k);
  }

  const entry = store.get(key);

  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1, retryAfterSec: 0 };
  }

  if (entry.count >= limit) {
    return {
      ok: false,
      remaining: 0,
      retryAfterSec: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  return { ok: true, remaining: limit - entry.count, retryAfterSec: 0 };
}

/** Test helper. */
export function resetRateLimitStore() {
  store.clear();
}
