/**
 * Flattens GitHub's contribution calendar (weeks of days) into one list of { date, count }, oldest first.
 *
 * @param {{ weeks?: Array<{ contributionDays?: Array<{ date: string, contributionCount: number }> }> } | undefined} calendar - The `contributionCalendar` object
 * @returns {Array<{ date: string, count: number }>} One entry per calendar day
 */
export const mapContributionDays = (calendar) =>
  (calendar?.weeks ?? [])
    .flatMap((week) => week.contributionDays ?? [])
    .map((day) => ({ date: day.date, count: day.contributionCount }))
    .sort((a, b) => a.date.localeCompare(b.date));
