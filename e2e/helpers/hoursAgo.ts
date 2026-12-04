/**
 * Returns an ISO timestamp the given number of hours before now.
 *
 * @param hours - Hours back from now
 * @returns ISO 8601 string
 */
export const hoursAgo = (hours: number): string => new Date(Date.now() - hours * 3_600_000).toISOString();
