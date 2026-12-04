import type { Experience } from "../../../../contexts/PortfolioContext";
import type { TimelineEvent } from "./TimelineEvent";
import { formatDateRange } from "./formatDateRange";

/**
 * Converts Experience data from portfolio context to TimelineEvent format
 *
 * @param exp - Experience object from PortfolioContext
 * @returns TimelineEvent object ready for timeline display
 *
 * @example
 * ```ts
 * const experience = {
 *   id: "1",
 *   company: "Tech Corp",
 *   position: "Senior Developer",
 *   startDate: "2022-01",
 *   endDate: null,
 *   description: "Building awesome apps",
 *   technologies: ["React", "TypeScript"]
 * };
 *
 * const event = experienceToTimelineEvent(experience);
 * // Returns: {
 * //   id: "1",
 * //   date: "Jan 2022 - Present",
 * //   title: "Senior Developer",
 * //   organization: "Tech Corp",
 * //   description: "Building awesome apps",
 * //   type: "work",
 * //   technologies: ["React", "TypeScript"]
 * // }
 * ```
 */
export const experienceToTimelineEvent = (exp: Experience): TimelineEvent => {
  return {
    id: exp.id,
    date: formatDateRange(exp.startDate, exp.endDate),
    title: exp.position,
    organization: exp.company,
    description: exp.description,
    type: "work",
    technologies: exp.technologies,
  };
};
