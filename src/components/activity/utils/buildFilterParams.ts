import { getDefaultVisibleKinds } from "./getDefaultVisibleKinds";
import type { ActivityFilters } from "../types";

/**
 * Turns filters into the query string that represents them. Values equal to the default are left out, so the plain page keeps a clean URL.
 *
 * @param filters - Filters to serialize
 * @returns Search params containing only non-default values
 */
export const buildFilterParams = (filters: ActivityFilters): URLSearchParams => {
  const params = new URLSearchParams();
  if (filters.kinds) {
    const defaults = getDefaultVisibleKinds();
    const same =
      filters.kinds.length === defaults.length && defaults.every((k) => filters.kinds!.includes(k));
    if (!same) params.set("kinds", filters.kinds.join(","));
  }
  if (filters.source !== "all") params.set("src", filters.source);
  if (filters.repo) params.set("repo", filters.repo);
  if (filters.query.trim()) params.set("q", filters.query.trim());
  return params;
};
