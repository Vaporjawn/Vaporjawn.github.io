import type { ContributionDay } from "../types";

/**
 * Chooses which week columns get a month label: the first column of each new month, skipping a label that would sit within two columns of the previous one.
 *
 * @param weeks - Weeks from weeksFromDays
 * @returns One entry per week, a short month name or an empty string
 */
export const monthLabelsForWeeks = (weeks: Array<Array<ContributionDay | null>>): string[] => {
  let lastMonth = -1;
  let lastIndex = -10;
  return weeks.map((week, index) => {
    const first = week.find((d): d is ContributionDay => d !== null);
    if (!first) return "";
    const month = Number(first.date.slice(5, 7)) - 1;
    if (month === lastMonth || index - lastIndex < 3) return "";
    lastMonth = month;
    lastIndex = index;
    return new Date(2000, month, 1).toLocaleDateString("en-GB", { month: "short" });
  });
};
