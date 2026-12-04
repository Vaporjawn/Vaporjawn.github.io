import type { ProjectFilters } from "../types/ProjectFilters";

/**
 * True when any search text or filter is applied (sort is not a filter). The page uses it to hide
 * the spotlight row and keep collections inline, and the toolbar uses it to show "Clear all".
 *
 * @param filters Current filter settings.
 */
export const hasActiveFilters = (filters: ProjectFilters): boolean =>
  filters.searchQuery.trim() !== "" ||
  filters.statusFilter !== "all" ||
  filters.categoryFilter !== "all" ||
  filters.languageFilter !== "all" ||
  filters.tags.length > 0 ||
  filters.showOnlyNpm ||
  filters.showOnlyFeatured ||
  filters.showOnlyDevpost ||
  filters.showOnlyDemo ||
  filters.showOnlyActive;
