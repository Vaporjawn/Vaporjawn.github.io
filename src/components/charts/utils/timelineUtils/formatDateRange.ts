import { formatMonth } from "./formatMonth";

/**
 * Formats a date range for timeline display
 *
 * @param startDate - Start date in YYYY-MM format
 * @param endDate - End date in YYYY-MM format, or null for ongoing positions
 * @returns Formatted date range (e.g., "Jan 2022 - Present" or "Mar 2020 - Dec 2021")
 *
 * @example
 * ```ts
 * formatDateRange("2022-01", null) // Returns: "Jan 2022 - Present"
 * formatDateRange("2020-03", "2021-12") // Returns: "Mar 2020 - Dec 2021"
 * ```
 */
export const formatDateRange = (startDate: string, endDate: string | null): string => {
  const start = formatMonth(startDate);
  const end = endDate ? formatMonth(endDate) : "Present";
  return `${start} - ${end}`;
};
