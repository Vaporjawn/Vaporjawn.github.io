import { isActivityFetchError } from "./isActivityFetchError";

/**
 * Turns a fetch failure into the sentence shown in the error banner. A rate-limit says when to try again, an offline failure says so, and either mentions saved results when some are on screen.
 *
 * @param error - Whatever the query threw
 * @param savedAt - Time (ms) of the saved data on screen, 0 or undefined when none
 * @param sourceName - "GitHub" or "npm", used in the sentence
 * @returns Banner text
 */
export const describeActivityError = (
  error: unknown,
  savedAt: number | undefined,
  sourceName: string
): string => {
  const saved = savedAt
    ? ` Showing saved results from ${new Date(savedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}.`
    : "";
  if (isActivityFetchError(error)) {
    if (error.kind === "rate-limit") {
      const retry = error.resetAt
        ? ` Try again at ${new Date(error.resetAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}.`
        : " Try again in a few minutes.";
      return `${sourceName} is rate limiting this network.${saved}${retry}`;
    }
    if (error.kind === "offline") return `This device looks offline.${saved}`;
    if (error.kind === "http") return `${sourceName} request failed (${error.status}).${saved}`;
  }
  const message = error instanceof Error && error.message ? error.message : `Could not load ${sourceName} data.`;
  return `${message}${saved}`;
};
