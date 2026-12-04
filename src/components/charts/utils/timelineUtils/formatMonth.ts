/**
 * Formats a date string from YYYY-MM format to readable month abbreviation + year
 *
 * @param dateStr - Date string in YYYY-MM format (e.g., "2024-01")
 * @returns Formatted date string (e.g., "Jan 2024")
 *
 * @example
 * ```ts
 * formatMonth("2024-03") // Returns: "Mar 2024"
 * ```
 */
export const formatMonth = (dateStr: string): string => {
  const [year, month] = dateStr.split("-");
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  return `${monthNames[parseInt(month) - 1]} ${year}`;
};
