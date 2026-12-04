import { Timestamp } from "firebase/firestore";

/**
 * Get date range for querying (default: last 30 days)
 * @param days - Number of days to look back
 * @returns Start and end timestamps
 */
export const getDateRange = (days: number = 30): { start: Timestamp; end: Timestamp } => {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);

  return {
    start: Timestamp.fromDate(start),
    end: Timestamp.fromDate(end),
  };
};
