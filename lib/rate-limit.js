import "server-only";

/**
 * Small fixed-window rate limiter kept in server memory. It blunts form spam
 * from a single address; on multi-instance hosting each instance keeps its
 * own window, so treat it as a speed bump, not a hard guarantee.
 */
const buckets = new Map();
const MAX_KEYS = 5000;

export function rateLimit(key, { limit, windowMs }) {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now - bucket.start >= windowMs) {
    if (buckets.size >= MAX_KEYS) {
      for (const [k, b] of buckets) {
        if (now - b.start >= windowMs) buckets.delete(k);
      }
      if (buckets.size >= MAX_KEYS) buckets.clear();
    }
    buckets.set(key, { start: now, count: 1 });
    return { allowed: true };
  }

  bucket.count += 1;
  return { allowed: bucket.count <= limit };
}
