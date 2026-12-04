import type { ActivityFetchError } from "./ActivityFetchError";

/**
 * Creates an error that records why a request failed, so the page can word the banner for a rate limit, an offline device or an HTTP failure.
 *
 * @param kind - Failure category
 * @param message - Technical message
 * @param extra - Optional HTTP status and rate-limit reset time (ms)
 * @returns The error object
 */
export const createActivityFetchError = (
  kind: ActivityFetchError["kind"],
  message: string,
  extra: { status?: number; resetAt?: number } = {}
): ActivityFetchError =>
  Object.assign(new Error(message), { isActivityFetchError: true as const, kind, ...extra });
