/**
 * Formats an ISO date as "Mar 2024". A missing or unparseable value returns undefined.
 *
 * @param value ISO date string.
 */
export const formatMonth = (value?: string): string | undefined => {
  if (!value) return undefined;
  const time = new Date(value);
  return Number.isNaN(time.getTime())
    ? undefined
    : time.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};
