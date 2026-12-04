import type { UnifiedProject } from "../../types/UnifiedProject";

/**
 * Builds a UnifiedProject for tests with an empty description and no sources.
 *
 * @param overrides Fields to set; id and title are required.
 */
export const makeProject = (
  overrides: Partial<UnifiedProject> & { id: string; title: string }
): UnifiedProject => ({
  description: "",
  sources: [],
  ...overrides,
});
