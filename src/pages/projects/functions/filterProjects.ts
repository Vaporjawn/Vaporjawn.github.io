import type { ProjectFilters } from "../types/ProjectFilters";
import type { UnifiedProject } from "../types/UnifiedProject";
import { getFreshness } from "./getFreshness";
import { splitSearchTerms } from "./splitSearchTerms";

/**
 * Applies the search text and every filter (everything except sorting).
 *
 * Search splits on whitespace and every term must match somewhere in the title, description,
 * npm name, language, technologies or topics. A selected status or category hides projects that
 * have none. Selected tags must all be present on the project.
 *
 * @param list Projects to filter (not mutated).
 * @param filters Current filter settings.
 * @param isStarred Resolves the effective featured flag, including local overrides.
 * @param now Reference time in epoch milliseconds for the activity filter (injectable for tests).
 */
export const filterProjects = (
  list: UnifiedProject[],
  filters: ProjectFilters,
  isStarred: (id: string, originalFeatured?: boolean) => boolean,
  now: number = Date.now()
): UnifiedProject[] => {
  const terms = splitSearchTerms(filters.searchQuery);
  const tags = filters.tags.map((tag) => tag.toLowerCase());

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
    if (filters.showOnlyDemo && !(project.liveUrl || project.homepage))
      return false;
    if (filters.showOnlyActive) {
      const freshness = getFreshness(project.lastActivityAt, now);
      if (!freshness || freshness.level === "dormant") return false;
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
    if (
      filters.languageFilter !== "all" &&
      project.language?.toLowerCase() !== filters.languageFilter.toLowerCase()
    ) {
      return false;
    }
    if (tags.length > 0) {
      const own = [
        ...(project.technologies ?? []),
        ...(project.topics ?? []),
        ...(project.language ? [project.language] : []),
      ].map((label) => label.toLowerCase());
      if (!tags.every((tag) => own.includes(tag))) return false;
    }
    if (terms.length > 0) {
      const haystacks = [
        project.title,
        project.description,
        project.npm?.name ?? "",
        project.language ?? "",
        ...(project.technologies ?? []),
        ...(project.topics ?? []),
      ].map((text) => text.toLowerCase());
      if (!terms.every((term) => haystacks.some((text) => text.includes(term))))
        return false;
    }
    return true;
  });
};
