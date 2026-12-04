import type { UnifiedProject } from "../types/UnifiedProject";

/** One segment of the language bar. `language` is undefined for the "Other" remainder. */
export interface LanguageSegment {
  label: string;
  language?: string;
  count: number;
}

/**
 * Counts projects per primary language and keeps the top few, folding the rest (and projects
 * with no language) into one "Other" segment. Ties break alphabetically so the order is stable.
 *
 * @param projects Projects to count.
 * @param top How many named languages to keep.
 */
export const buildLanguageBreakdown = (
  projects: Pick<UnifiedProject, "language">[],
  top = 5
): LanguageSegment[] => {
  const counts = new Map<string, number>();
  let none = 0;
  for (const project of projects) {
    if (project.language)
      counts.set(project.language, (counts.get(project.language) ?? 0) + 1);
    else none += 1;
  }
  const ranked = [...counts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );
  const named = ranked.slice(0, top).map(([language, count]) => ({
    label: language,
    language,
    count,
  }));
  const other = ranked.slice(top).reduce((sum, [, count]) => sum + count, none);
  return other > 0 ? [...named, { label: "Other", count: other }] : named;
};
