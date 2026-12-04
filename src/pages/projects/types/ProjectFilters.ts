/** Fields the projects list can be sorted by. */
export type ProjectSortKey =
  "activity" | "name" | "stars" | "downloads" | "featured";

/** Sort direction. */
export type ProjectSortOrder = "asc" | "desc";

/** Card grid, table, or one-line compact rows. */
export type ProjectViewMode = "cards" | "table" | "compact";

/** Every user-controlled filter and sort setting on the projects page. */
export interface ProjectFilters {
  searchQuery: string;
  statusFilter: string;
  categoryFilter: string;
  /** Primary language, or "all". */
  languageFilter: string;
  /** Selected tags; a project must carry every one (technology, topic or language). */
  tags: string[];
  showOnlyNpm: boolean;
  showOnlyFeatured: boolean;
  showOnlyDevpost: boolean;
  /** Only projects with a live demo or homepage. */
  showOnlyDemo: boolean;
  /** Only projects with activity in the last 365 days. */
  showOnlyActive: boolean;
  sortBy: ProjectSortKey;
  sortOrder: ProjectSortOrder;
}
