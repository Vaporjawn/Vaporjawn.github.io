import type { UnifiedProject } from "../types/UnifiedProject";

/**
 * Labels for a project's tag chips: its technologies when it has them, otherwise its language
 * followed by its GitHub topics. Labels that match a search term come first (stable otherwise),
 * so a match that exists only in a topic is visible on the card.
 *
 * @param project The project.
 * @param terms Lowercase search terms to bring forward.
 */
export const getChipLabels = (
  project: Pick<UnifiedProject, "technologies" | "language" | "topics">,
  terms: string[] = []
): string[] => {
  const labels = project.technologies?.length
    ? project.technologies
    : [project.language, ...(project.topics ?? [])].filter(
        (label): label is string => Boolean(label)
      );
  if (terms.length === 0) return labels;
  /** True when the label contains any search term. */
  const matches = (label: string) =>
    terms.some((term) => label.toLowerCase().includes(term));
  return [...labels.filter(matches), ...labels.filter((l) => !matches(l))];
};
