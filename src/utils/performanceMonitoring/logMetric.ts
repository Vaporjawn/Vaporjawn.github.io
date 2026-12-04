import { addBreadcrumb, captureMessage } from "../errorTracking";

/**
 * Records a performance metric: adds a Sentry breadcrumb, reports a `warning` message to Sentry when the value is rated poor, and logs the value with its rating (good, needs improvement or poor) to the console.
 *
 * @param name - Metric name, for example `LCP`
 * @param value - Measured value in milliseconds
 * @param thresholds - Upper bounds for the `good` and `needsImprovement` ratings
 */
export const logMetric = (
  name: string,
  value: number,
  thresholds: { good: number; needsImprovement: number }
): void => {
  const status = value <= thresholds.good ? "good" : value <= thresholds.needsImprovement ? "needs improvement" : "poor";

  addBreadcrumb(`Performance: ${name}`, "performance", "info");

  if (status === "poor") {
    captureMessage(`Poor ${name}: ${value.toFixed(2)}ms (threshold: ${thresholds.needsImprovement}ms)`, "warning");
  }

  console.log(`[Performance] ${name}: ${value.toFixed(2)}ms (${status})`);
};
