import type { CacheEnvelope } from "./CacheEnvelope";

/**
 * Check if cache is still valid (not expired)
 */
export const isCacheValid = (key: string, ttlMs: number, version = 1): boolean => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return false;

    const envelope: CacheEnvelope<unknown> = JSON.parse(raw);

    // Version check
    if (envelope.version !== version) return false;

    // TTL check
    const age = Date.now() - envelope.timestamp;
    return age < ttlMs;
  } catch {
    return false;
  }
};
