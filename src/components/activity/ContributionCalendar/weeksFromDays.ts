import type { ContributionDay } from "../types";

/** Most weeks drawn (one year plus the current partial week). */
const MAX_WEEKS = 53;

/**
 * Arranges daily counts into Sunday-first weeks of seven slots, padding the first and last week with nulls, keeping only the newest 53 weeks.
 *
 * @param days - Contribution days in any order
 * @returns Weeks, oldest first, each with seven entries (null where there is no day)
 */
export const weeksFromDays = (days: ContributionDay[]): Array<Array<ContributionDay | null>> => {
  if (days.length === 0) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const [year, month, day] = sorted[0].date.split("-").map(Number);
  const leading = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const slots: Array<ContributionDay | null> = [...Array<null>(leading).fill(null), ...sorted];
  while (slots.length % 7 !== 0) slots.push(null);
  const weeks: Array<Array<ContributionDay | null>> = [];
  for (let i = 0; i < slots.length; i += 7) weeks.push(slots.slice(i, i + 7));
  return weeks.slice(-MAX_WEEKS);
};
