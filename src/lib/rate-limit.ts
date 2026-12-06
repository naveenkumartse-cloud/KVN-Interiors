interface RateBucket {
  timestamps: number[];
}

const DEFAULT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_MAX_REQUESTS = 5;

const buckets = new Map<string, RateBucket>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(
  key: string,
  now = Date.now(),
  windowMs = DEFAULT_WINDOW_MS,
  maxRequests = DEFAULT_MAX_REQUESTS
): RateLimitResult {
  const cutoff = now - windowMs;
  const current = buckets.get(key) ?? { timestamps: [] };
  const active = current.timestamps.filter((t) => t > cutoff);

  if (active.length >= maxRequests) {
    const oldest = active[0] ?? now;
    const retryAfterMs = Math.max(1000, oldest + windowMs - now);
    buckets.set(key, { timestamps: active });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  active.push(now);
  buckets.set(key, { timestamps: active });

  // Opportunistic cleanup to keep memory bounded
  if (buckets.size > 500) {
    for (const [entryKey, entry] of buckets.entries()) {
      const fresh = entry.timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        buckets.delete(entryKey);
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - active.length),
    retryAfterSeconds: 0,
  };
}

export function clearRateLimitBuckets(): void {
  buckets.clear();
}
