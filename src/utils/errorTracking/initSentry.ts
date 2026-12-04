import * as Sentry from "@sentry/react";

const SENTRY_DSN = import.meta.env.VITE_SENTRY_DSN || "";

const environment = import.meta.env.MODE || "development";

/**
 * Initializes Sentry error reporting. Does nothing when `VITE_SENTRY_DSN` is not set.
 */
export const initSentry = (): void => {
  if (!SENTRY_DSN) {
    console.warn("Sentry not initialized: Missing DSN");
    return;
  }

  Sentry.init({
    dsn: SENTRY_DSN,
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.replayIntegration({
        maskAllText: true,
        blockAllMedia: true,
      }),
    ],
    environment,
    // Performance Monitoring
    tracesSampleRate: environment === "production" ? 0.1 : 1.0, // 10% in prod, 100% in dev
    // Session Replay
    replaysSessionSampleRate: 0.1, // 10% of sessions
    replaysOnErrorSampleRate: 1.0, // 100% of sessions with errors
    // Release tracking
    release: `portfolio@${import.meta.env.VITE_APP_VERSION || "1.0.0"}`,
    // Ignore specific errors
    ignoreErrors: [
      "ResizeObserver loop limit exceeded",
      "Non-Error promise rejection captured",
      "ChunkLoadError",
    ],
    beforeSend(event, hint) {
      // Filter out development errors
      if (environment === "development") {
        console.log("Sentry Event:", event, hint);
      }
      return event;
    },
  });

  console.log("Sentry initialized for environment:", environment);
};
