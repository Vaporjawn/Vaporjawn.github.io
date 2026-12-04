import type { ActivityData } from "./ActivityData";

/**
 * Saves the last good result to localStorage so a repeat visit paints instantly. Quota and privacy-mode errors are ignored.
 *
 * @param cacheKey - localStorage key
 * @param data - Data to save
 */
export const writeGithubActivityCache = (cacheKey: string, data: ActivityData): void => {
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ fetchedAt: Date.now(), data }));
  } catch {
    // ignore
  }
};
