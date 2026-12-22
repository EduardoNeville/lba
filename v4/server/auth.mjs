import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const DEFAULT_TOKEN_TTL_SECONDS = 12 * 60 * 60;

function equalBuffers(left, right) {
  return left.length === right.length && timingSafeEqual(left, right);
}

// Hash both values first so timingSafeEqual never leaks length differences.
export function safeEqual(actual, expected) {
  const left = createHash('sha256').update(String(actual ?? '')).digest();
  const right = createHash('sha256').update(String(expected ?? '')).digest();
  return timingSafeEqual(left, right);
}

export function signToken(payload, secret, ttlSeconds = DEFAULT_TOKEN_TTL_SECONDS) {
  if (!secret) throw new Error('Session secret is required to sign tokens.');
  const now = Math.floor(Date.now() / 1000);
  const body = { ...payload, iat: now, exp: now + ttlSeconds };
  const encoded = Buffer.from(JSON.stringify(body), 'utf8').toString('base64url');
  const signature = createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${signature}`;
}

export function verifyToken(token, secret) {
  if (typeof token !== 'string' || !secret) return null;
  const separator = token.indexOf('.');
  if (separator <= 0 || separator !== token.lastIndexOf('.')) return null;
  const encoded = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  const expected = Buffer.from(createHmac('sha256', secret).update(encoded).digest('base64url'), 'utf8');
  const given = Buffer.from(signature, 'utf8');
  if (!equalBuffers(given, expected)) return null;
  let payload;
  try {
    payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null;
  if (typeof payload.email !== 'string' || !payload.email) return null;
  if (typeof payload.exp !== 'number' || payload.exp <= Math.floor(Date.now() / 1000)) return null;
  return payload;
}

export function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 10 } = {}) {
  const buckets = new Map();

  function prune(now) {
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(key);
    }
  }

  return {
    consume(key) {
      const now = Date.now();
      if (buckets.size > 1000) prune(now);
      let bucket = buckets.get(key);
      if (!bucket || bucket.resetAt <= now) {
        bucket = { count: 0, resetAt: now + windowMs };
        buckets.set(key, bucket);
      }
      bucket.count += 1;
      return {
        allowed: bucket.count <= max,
        remaining: Math.max(0, max - bucket.count),
        retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
      };
    },
    reset(key) {
      buckets.delete(key);
    },
  };
}
