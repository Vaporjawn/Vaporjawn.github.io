import type { UnifiedProject } from "../types/UnifiedProject";

/**
 * Best single URL for a project's title link: the live site (only when it is
 * believed reachable), else GitHub, else npm, else Devpost.
 *
 * @param project The project.
 * @param siteReachable Whether the live site / homepage is believed to work.
 */
export const getPrimaryUrl = (
  project: UnifiedProject,
  siteReachable: boolean
): string | undefined => {
  const site = project.liveUrl || project.homepage;
  if (site && siteReachable) return site;
  return project.github?.url || project.npm?.url || project.devpost?.url;
};
