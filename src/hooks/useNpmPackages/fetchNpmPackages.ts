import { fetchJson } from "../activityFetch/fetchJson";
import { enrichNpmDownloads } from "./enrichNpmDownloads";
import type { NpmPackageNormalized } from "./NpmPackageNormalized";
import { normalizeNpmSearchResult } from "./normalizeNpmSearchResult";
import type { RawNpmSearchResultItem } from "./RawNpmSearchResultItem";

/**
 * Searches npm for a maintainer's packages, normalizes them, sorts newest publish first and adds weekly downloads for the first ten. Throws an ActivityFetchError when the search fails.
 *
 * @param maintainer - npm username
 * @param size - Maximum search results
 * @param fetchDownloads - Whether to add weekly download counts
 * @returns Normalized packages
 */
export const fetchNpmPackages = async (
  maintainer: string,
  size: number,
  fetchDownloads: boolean
): Promise<NpmPackageNormalized[]> => {
  const url = `https://registry.npmjs.org/-/v1/search?text=maintainer:${encodeURIComponent(maintainer)}&size=${size}`;
  const json = (await fetchJson(url, "npm search")) as { objects?: RawNpmSearchResultItem[] };
  const normalized = (json.objects || []).map(normalizeNpmSearchResult);
  normalized.sort((a, b) => {
    const da = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
    const db = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
    return db - da;
  });
  return fetchDownloads ? enrichNpmDownloads(normalized) : normalized;
};
