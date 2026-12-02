import "server-only";

/**
 * In-memory sliding-window rate limiter keyed by client IP.
 *
 * NOTE: State lives in a single server instance's memory. On Vercel each
 * serverless/fluid instance keeps its own map, so limits are per instance.
 * For strict multi-instance limits, swap this module for Upstash Redis
 * (`@upstash/ratelimit` + `@upstash/redis`, `Ratelimit.slidingWindow(15, "1 m")`)
 * while keeping the same `checkRateLimit` signature.
 */

export const RATE_LIMIT_MAX = 15;
export const RATE_LIMIT_WINDOW_MS = 60_000;
const SWEEP_INTERVAL_MS = 60_000;
const MAX_TRACKED_KEYS = 10_000;

const buckets = new Map<string, number[]>();
let lastSweep = Date.now();

export type RateLimitResult = {
  allowed: boolean;
  limit: number;
  remaining: number;
  /** Seconds until the oldest request in the window expires. */
  retryAfter: number;
};

/** Drop buckets whose newest timestamp has fallen out of the window. */
function sweep(now: number) {
  if (now - lastSweep < SWEEP_INTERVAL_MS && buckets.size < MAX_TRACKED_KEYS) {
    return;
  }
  lastSweep = now;
  for (const [key, hits] of buckets) {
    const newest = hits[hits.length - 1];
    if (newest === undefined || now - newest >= RATE_LIMIT_WINDOW_MS) {
      buckets.delete(key);
    }
  }
}

export function checkRateLimit(key: string, now = Date.now()): RateLimitResult {
  sweep(now);

  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const hits = (buckets.get(key) ?? []).filter((t) => t > windowStart);

  if (hits.length >= RATE_LIMIT_MAX) {
    buckets.set(key, hits);
    const retryAfter = Math.max(1, Math.ceil((hits[0] + RATE_LIMIT_WINDOW_MS - now) / 1000));
    return { allowed: false, limit: RATE_LIMIT_MAX, remaining: 0, retryAfter };
  }

  hits.push(now);
  buckets.set(key, hits);
  return {
    allowed: true,
    limit: RATE_LIMIT_MAX,
    remaining: RATE_LIMIT_MAX - hits.length,
    retryAfter: 0,
  };
}
