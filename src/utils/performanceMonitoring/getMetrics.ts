import type { PerformanceMetrics } from "./PerformanceMetrics";
import { metrics } from "./metrics";

/**
 * Returns a copy of the performance metrics collected so far.
 */
export const getMetrics = (): PerformanceMetrics => {
  return { ...metrics };
};
