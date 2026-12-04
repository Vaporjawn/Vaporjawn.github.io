import type { ProjectSortKey, ProjectSortOrder } from "../types/ProjectFilters";

/** One entry of the combined sort select. */
export interface SortOption {
  key: ProjectSortKey;
  order: ProjectSortOrder;
  label: string;
}

/** Sort key and direction as single readable choices. Both directions exist so a table-header sort always has a matching option. */
export const SORT_OPTIONS: readonly SortOption[] = [
  { key: "activity", order: "desc", label: "Last activity, newest first" },
  { key: "activity", order: "asc", label: "Last activity, oldest first" },
  { key: "name", order: "asc", label: "Name A to Z" },
  { key: "name", order: "desc", label: "Name Z to A" },
  { key: "stars", order: "desc", label: "GitHub stars, most first" },
  { key: "stars", order: "asc", label: "GitHub stars, fewest first" },
  { key: "downloads", order: "desc", label: "npm downloads, most first" },
  { key: "downloads", order: "asc", label: "npm downloads, fewest first" },
  { key: "featured", order: "desc", label: "Featured first" },
  { key: "featured", order: "asc", label: "Featured last" },
];
