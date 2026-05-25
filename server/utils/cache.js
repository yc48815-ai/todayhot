const store = new Map();

const DEFAULT_TTL = Number(process.env.CACHE_TTL) || 600;

/**
 * @returns {{ data: unknown, expiresAt: number } | null}
 */
export function getCache(key) {
  const entry = store.get(key);
  if (!entry) return null;

  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return null;
  }

  return entry;
}

export function setCache(key, data, ttlSec = DEFAULT_TTL) {
  const ttl = Number(ttlSec) || DEFAULT_TTL;
  store.set(key, {
    data,
    expiresAt: Date.now() + ttl * 1000,
  });
}

export function deleteCache(key) {
  store.delete(key);
}

export function getDefaultTtl() {
  return DEFAULT_TTL;
}
