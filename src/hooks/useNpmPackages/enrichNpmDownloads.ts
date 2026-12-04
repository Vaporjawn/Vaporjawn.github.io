import { fetchNpmWeeklyDownloads } from "./fetchNpmWeeklyDownloads";
import type { NpmPackageNormalized } from "./NpmPackageNormalized";

/**
 * Adds weekly download counts to the first ten packages. A failed lookup leaves that package without a number.
 *
 * @param items - Packages to enrich
 * @returns The same packages with weeklyDownloads where known
 */
export const enrichNpmDownloads = async (items: NpmPackageNormalized[]): Promise<NpmPackageNormalized[]> => {
  const enriched = await Promise.all(
    items.slice(0, 10).map(async (p) => ({ ...p, weeklyDownloads: await fetchNpmWeeklyDownloads(p.name) }))
  );
  return items.map((p) => enriched.find((e) => e.name === p.name) || p);
};
