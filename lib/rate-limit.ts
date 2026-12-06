interface RateLimitRecord {
  count: number;
  resetTime: number;
}

const memoryStore = new Map<string, RateLimitRecord>();

// Cleanup stale records periodically
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    memoryStore.forEach((value, key) => {
      if (value.resetTime < now) {
        memoryStore.delete(key);
      }
    });
  }, 60000); // Clean every minute
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

/**
 * In-memory sliding window rate limiter
 * @param identifier Client identifier (IP address, hashed header, etc.)
 * @param limit Max requests allowed in the window
 * @param windowMs Window duration in milliseconds (default: 60s)
 */
export function rateLimit(
  identifier: string,
  limit: number = 30,
  windowMs: number = 60000
): RateLimitResult {
  const now = Date.now();
  const record = memoryStore.get(identifier);

  if (!record || record.resetTime < now) {
    const newRecord: RateLimitRecord = {
      count: 1,
      resetTime: now + windowMs,
    };
    memoryStore.set(identifier, newRecord);
    return {
      success: true,
      limit,
      remaining: limit - 1,
      reset: Math.ceil(windowMs / 1000),
    };
  }

  if (record.count >= limit) {
    const remainingSeconds = Math.max(0, Math.ceil((record.resetTime - now) / 1000));
    return {
      success: false,
      limit,
      remaining: 0,
      reset: remainingSeconds,
    };
  }

  record.count += 1;
  const remainingSeconds = Math.max(0, Math.ceil((record.resetTime - now) / 1000));
  return {
    success: true,
    limit,
    remaining: limit - record.count,
    reset: remainingSeconds,
  };
}
