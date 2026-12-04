import type { UnifiedProject } from "../types/UnifiedProject";

/**
 * What a project's copy button puts on the clipboard: an install command for an npm package,
 * otherwise a clone command for its GitHub repository.
 *
 * @param project The project.
 */
export const getCopyCommand = (
  project: Pick<UnifiedProject, "npm" | "github">
): string | undefined => {
  if (project.npm?.name) return `npm i ${project.npm.name}`;
  if (project.github?.url) return `git clone ${project.github.url}`;
  return undefined;
};
