import { trackEvent } from "./trackEvent";

/**
 * Records an error that the visitor saw.
 *
 * @param errorType - Kind of error
 * @param errorMessage - Human-readable error message
 */
export const trackErrorEncountered = (errorType: string, errorMessage: string): void => {
  trackEvent({
    action: "error_encountered",
    category: "Error",
    label: `${errorType}: ${errorMessage}`,
  });
};
