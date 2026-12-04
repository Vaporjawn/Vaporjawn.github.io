/**
 * Adds whole days to a calendar date string without any timezone or daylight saving drift.
 *
 * @param dateKey - Calendar date as YYYY-MM-DD
 * @param days - Days to add, negative to go back
 * @returns The resulting calendar date as YYYY-MM-DD
 */
export const addDays = (dateKey: string, days: number): string => {
  const [year, month, day] = dateKey.split("-").map(Number);
  const shifted = new Date(Date.UTC(year, month - 1, day + days));
  return shifted.toISOString().slice(0, 10);
};
