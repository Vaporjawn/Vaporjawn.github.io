import type { NpmPackageNormalized } from "./NpmPackageNormalized";

/**
 * Reads the last good npm result from localStorage.
 *
 * @param cacheKey - localStorage key
 * @returns Saved packages and the time they were saved, or null
 */
export const readNpmPackagesCache = (
  cacheKey: string
): { fetchedAt: number; data: NpmPackageNormalized[] } | null => {
  try {
    const raw = localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { fetchedAt?: number; data?: NpmPackageNormalized[] };
    if (!parsed.fetchedAt || !Array.isArray(parsed.data)) return null;
    return { fetchedAt: parsed.fetchedAt, data: parsed.data };
  } catch {
    return null;
  }
};
