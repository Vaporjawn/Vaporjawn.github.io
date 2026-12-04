import * as Sentry from "@sentry/react";

/**
 * Adds a breadcrumb to the Sentry trail, so later errors show what happened before them.
 *
 * @param message - What happened
 * @param category - Group for filtering breadcrumbs
 * @param level - Severity, `info` by default
 */
export const addBreadcrumb = (message: string, category: string, level: Sentry.SeverityLevel = "info"): void => {
  Sentry.addBreadcrumb({
    message,
    category,
    level,
    timestamp: Date.now() / 1000,
  });
};
