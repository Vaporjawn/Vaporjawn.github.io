/** Fields the projects list can be sorted by. */
export type ProjectSortKey =
  "activity" | "name" | "stars" | "downloads" | "featured";

/** Sort direction. */
export type ProjectSortOrder = "asc" | "desc";

/** Card grid or table. */
export type ProjectViewMode = "cards" | "table";

/** Every user-controlled filter and sort setting on the projects page. */
export interface ProjectFilters {
  searchQuery: string;
  statusFilter: string;
  categoryFilter: string;
  showOnlyNpm: boolean;
  showOnlyFeatured: boolean;
  showOnlyDevpost: boolean;
  sortBy: ProjectSortKey;
  sortOrder: ProjectSortOrder;
}
