import { addBreadcrumb } from "../errorTracking";

/**
 * Logs a console warning for every main-thread task longer than 50 ms. Does nothing when `PerformanceObserver` is unsupported.
 */
export const monitorLongTasks = (): void => {
  if (!window.PerformanceObserver) return;

  const longTaskObserver = new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.duration > 50) {
        console.warn(`[Performance] Long task detected: ${entry.duration.toFixed(2)}ms`, entry);
        addBreadcrumb(`Long task: ${entry.duration.toFixed(2)}ms`, "performance", "warning");
      }
    }
  });

  try {
    longTaskObserver.observe({ type: "longtask", buffered: true });
  } catch (e) {
    console.warn("Long task observer not supported:", e);
  }
};
