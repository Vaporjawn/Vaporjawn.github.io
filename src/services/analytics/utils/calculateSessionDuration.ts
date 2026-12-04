/**
 * Calculate session duration in seconds
 * @param startTime - Session start timestamp
 * @param endTime - Session end timestamp
 * @returns Duration in seconds
 */
export const calculateSessionDuration = (startTime: number, endTime: number): number => {
  return Math.floor((endTime - startTime) / 1000);
};
