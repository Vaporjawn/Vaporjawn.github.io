import { trackTimeOnPage } from "./trackTimeOnPage";

/**
 * Starts reporting time-on-page milestones (30 seconds, 1, 2 and 5 minutes), each once. Returns a cleanup function that stops the timer, or nothing on the server.
 */
export const initTimeTracking = (): (() => void) | void => {
  if (typeof window === "undefined") return;

  const startTime = Date.now();
  const intervals = [30, 60, 120, 300]; // 30s, 1min, 2min, 5min
  const tracked: Record<number, boolean> = {};

  const checkInterval = setInterval(() => {
    const secondsOnPage = Math.floor((Date.now() - startTime) / 1000);

    intervals.forEach((interval) => {
      if (secondsOnPage >= interval && !tracked[interval]) {
        tracked[interval] = true;
        trackTimeOnPage(interval);
      }
    });

    // Stop tracking after 5 minutes
    if (secondsOnPage >= 300) {
      clearInterval(checkInterval);
    }
  }, 1000);

  // Cleanup on unmount
  return () => clearInterval(checkInterval);
};
