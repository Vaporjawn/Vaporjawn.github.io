import type { NpmPackageNormalized } from "./NpmPackageNormalized";

/**
 * Saves the last good npm result to localStorage. Quota errors are ignored.
 *
 * @param cacheKey - localStorage key
 * @param data - Packages to save
 */
export const writeNpmPackagesCache = (cacheKey: string, data: NpmPackageNormalized[]): void => {
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ fetchedAt: Date.now(), data }));
  } catch {
    // ignore quota errors
  }
};
