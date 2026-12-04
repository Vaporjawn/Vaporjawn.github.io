import type { CacheEnvelope } from "./CacheEnvelope";

/**
 * Get cache age in milliseconds
 */
export const getCacheAge = (key: string): number | null => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    const envelope: CacheEnvelope<unknown> = JSON.parse(raw);
    return Date.now() - envelope.timestamp;
  } catch {
    return null;
  }
};
