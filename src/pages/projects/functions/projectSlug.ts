import { slugify } from "../../../utils/slugify";
import type { UnifiedProject } from "../types/UnifiedProject";

/**
 * URL-safe identifier for a project, used by the `project` query parameter. It is the slugified
 * title (readable in a shared link), falling back to the id for a title that slugifies to nothing.
 *
 * @param project The project.
 */
export const projectSlug = (
  project: Pick<UnifiedProject, "id" | "title">
): string => slugify(project.title) || project.id;
