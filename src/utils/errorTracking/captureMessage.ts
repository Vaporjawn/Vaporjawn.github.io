import * as Sentry from "@sentry/react";

/**
 * Sends a plain message to Sentry.
 *
 * @param message - Text to report
 * @param level - Severity, `info` by default
 */
export const captureMessage = (message: string, level: Sentry.SeverityLevel = "info"): void => {
  Sentry.captureMessage(message, level);
};
