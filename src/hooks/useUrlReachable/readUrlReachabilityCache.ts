import type { CacheEntry } from "./CacheEntry";
import { memoryCache } from "./memoryCache";
import { CACHE_KEY_PREFIX } from "./CACHE_KEY_PREFIX";

/**
 * Reads a cached reachability result for a URL.
 *
 * @param url - The URL that was checked
 * @returns The cache entry, or `undefined` when none exists or it has expired
 */
export const readUrlReachabilityCache = (url: string): CacheEntry | undefined => {
  const cached = memoryCache.get(url);
  if (cached) return cached;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY_PREFIX + url);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as CacheEntry;
    memoryCache.set(url, parsed);
    return parsed;
  } catch {
    return undefined;
  }
};
