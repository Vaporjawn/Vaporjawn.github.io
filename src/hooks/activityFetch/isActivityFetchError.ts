import type { ActivityFetchError } from "./ActivityFetchError";

/**
 * Tells whether a thrown value is an ActivityFetchError.
 *
 * @param value - Any thrown value
 * @returns True for errors made by createActivityFetchError
 */
export const isActivityFetchError = (value: unknown): value is ActivityFetchError =>
  value instanceof Error && (value as Partial<ActivityFetchError>).isActivityFetchError === true;
