import type { UnifiedProject } from "../types/UnifiedProject";

/**
 * Muted one-liner for a project with no real description: its first two topics, else
 * "No description yet". The language is not used because the meta line and a tag chip already show it.
 *
 * @param project The project.
 */
export const getDescriptionFallback = (
  project: Pick<UnifiedProject, "topics">
): string => {
  const topics = (project.topics ?? []).slice(0, 2).join(" \u00b7 ");
  return topics || "No description yet";
};
