import { metrics } from "./metrics";

/**
 * Prints every collected metric to the console in one group.
 */
export const reportAllMetrics = (): void => {
  console.group("[Performance Metrics]");
  console.table(metrics);
  console.groupEnd();

  // Send to analytics if available
  if (window.gtag) {
    Object.entries(metrics).forEach(([key, value]) => {
      if (value !== null) {
        window.gtag?.("event", "web_vitals", {
          event_category: "Performance",
          event_label: key.toUpperCase(),
          value: Math.round(value),
        });
      }
    });
  }
};
