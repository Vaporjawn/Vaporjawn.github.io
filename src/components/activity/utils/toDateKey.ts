/**
 * Formats a date as its local calendar day, YYYY-MM-DD.
 *
 * @param date - The moment to format
 * @returns Local calendar date string
 */
export const toDateKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
