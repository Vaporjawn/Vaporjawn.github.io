import type { ProjectSortKey, ProjectSortOrder } from "../types/ProjectFilters";
import type { UnifiedProject } from "../types/UnifiedProject";

/**
 * Returns a sorted copy of the list. Ties fall back to title so the order is stable.
 *
 * @param list Projects to sort (not mutated).
 * @param sortBy Field to sort by.
 * @param sortOrder "desc" puts the largest, newest or featured values first.
 * @param isStarred Resolves the effective featured flag, including local overrides.
 */
export const sortProjects = (
  list: UnifiedProject[],
  sortBy: ProjectSortKey,
  sortOrder: ProjectSortOrder,
  isStarred: (id: string, originalFeatured?: boolean) => boolean
): UnifiedProject[] =>
  [...list].sort((a, b) => {
    let result = 0;
    switch (sortBy) {
      case "name":
        result = a.title.localeCompare(b.title);
        break;
      case "stars":
        result = (b.stars || 0) - (a.stars || 0);
        break;
      case "downloads":
        result = (b.downloadsPerWeek || 0) - (a.downloadsPerWeek || 0);
        break;
      case "featured": {
        const aFeatured = isStarred(a.id, a.featured || false);
        const bFeatured = isStarred(b.id, b.featured || false);
        if (aFeatured && !bFeatured) result = -1;
        else if (!aFeatured && bFeatured) result = 1;
        break;
      }
      case "activity":
      default: {
        // Archived repositories sort after live ones in the default (newest first) order.
        if (
          sortOrder === "desc" &&
          Boolean(a.archived) !== Boolean(b.archived)
        ) {
          return a.archived ? 1 : -1;
        }
        const aTime = a.lastActivityAt
          ? new Date(a.lastActivityAt).getTime()
          : 0;
        const bTime = b.lastActivityAt
          ? new Date(b.lastActivityAt).getTime()
          : 0;
        result = bTime - aTime;
        break;
      }
    }
    if (sortOrder === "asc") result = -result;
    if (result === 0) result = a.title.localeCompare(b.title);
    return result;
  });
