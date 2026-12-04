import type { ActivityFilters } from "../types";

/**
 * Tells whether any filter differs from the default view.
 *
 * @param filters - Current filters
 * @returns True when "Clear filters" has something to clear
 */
export const isFiltersActive = (filters: ActivityFilters): boolean =>
  filters.kinds !== null ||
  filters.source !== "all" ||
  filters.repo !== "" ||
  filters.query.trim() !== "";
