import type { CacheEnvelope } from "./CacheEnvelope";
import { CACHE_VERSION } from "./CACHE_VERSION";

/**
 * Read and validate the cache envelope. Never throws: storage can be missing
 * (SSR/tests), blocked (Safari private mode, disabled cookies) or hold junk.
 */
export const readGithubReposCacheEnvelope = (cacheKey: string): CacheEnvelope | null => {
  try {
    const raw = window.localStorage?.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEnvelope;
    if (parsed.version !== CACHE_VERSION || !Array.isArray(parsed.repos)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};
