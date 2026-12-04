import * as Sentry from "@sentry/react";

/**
 * Sends a handled error to Sentry, with extra context when given.
 *
 * @param error - The error to report
 * @param context - Extra key/value details attached to the report
 */
export const captureError = (error: Error, context?: Record<string, unknown>): void => {
  if (context) {
    Sentry.setContext("additional_info", context);
  }
  Sentry.captureException(error);
};
