import type { ProjectFilters } from "../types/ProjectFilters";
import type { UnifiedProject } from "../types/UnifiedProject";

/**
 * Applies the search text and the npm, featured, Devpost, status and category
 * filters (everything except sorting).
 *
 * A selected status or category now hides projects that have none, instead of
 * keeping them: GitHub-only repos have no status or category and previously
 * passed every status and category filter.
 *
 * @param list Projects to filter (not mutated).
 * @param filters Current filter settings.
 * @param isStarred Resolves the effective featured flag, including local overrides.
 */
export const filterProjects = (
  list: UnifiedProject[],
  filters: ProjectFilters,
  isStarred: (id: string, originalFeatured?: boolean) => boolean
): UnifiedProject[] => {
  const query = filters.searchQuery.trim().toLowerCase();

  return list.filter((project) => {
    if (
      filters.showOnlyNpm &&
      !(project.npm && project.sources.includes("npm"))
    )
      return false;
    if (filters.showOnlyFeatured && !isStarred(project.id, project.featured))
      return false;
    if (
      filters.showOnlyDevpost &&
      !(project.devpost && project.sources.includes("devpost"))
    ) {
      return false;
    }
    if (
      filters.statusFilter !== "all" &&
      project.status !== filters.statusFilter
    )
      return false;
    if (
      filters.categoryFilter !== "all" &&
      project.category !== filters.categoryFilter
    ) {
      return false;
    }
    if (query) {
      const haystacks = [
        project.title,
        project.description,
        project.npm?.name ?? "",
        project.language ?? "",
        ...(project.technologies ?? []),
        ...(project.topics ?? []),
      ];
      if (!haystacks.some((text) => text.toLowerCase().includes(query)))
        return false;
    }
    return true;
  });
};
