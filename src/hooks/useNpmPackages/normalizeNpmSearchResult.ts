import type { RawNpmSearchResultItem } from "./RawNpmSearchResultItem";
import type { NpmPackageNormalized } from "./NpmPackageNormalized";

/**
 * Normalize raw search item into our internal shape.
 */
export const normalizeNpmSearchResult = (item: RawNpmSearchResultItem): NpmPackageNormalized => {
  const p = item.package;
  return {
    name: p.name,
    version: p.version,
    description: p.description || "",
    publishedAt: p.date,
    homepage: p.links?.homepage,
    repository: p.links?.repository,
    npmUrl: p.links?.npm,
    keywords: p.keywords || [],
  };
};
