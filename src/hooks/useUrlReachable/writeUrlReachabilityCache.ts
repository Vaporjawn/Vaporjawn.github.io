import type { CacheEntry } from "./CacheEntry";
import { memoryCache } from "./memoryCache";
import { CACHE_KEY_PREFIX } from "./CACHE_KEY_PREFIX";

/**
 * Stores a reachability result for a URL together with the time it was checked.
 *
 * @param url - The URL that was checked
 * @param reachable - Whether the URL responded
 */
export const writeUrlReachabilityCache = (url: string, reachable: boolean): void => {
  const entry: CacheEntry = { reachable, checkedAt: Date.now() };
  memoryCache.set(url, entry);
  try {
    window.localStorage.setItem(CACHE_KEY_PREFIX + url, JSON.stringify(entry));
  } catch {
    // Storage full or unavailable (e.g. private browsing) - in-memory cache still applies.
  }
};
