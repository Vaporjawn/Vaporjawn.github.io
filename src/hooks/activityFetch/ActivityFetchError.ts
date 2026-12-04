/** Why a data request for the Activity page failed. */
export interface ActivityFetchError extends Error {
  /** Marker used by the type guard */
  isActivityFetchError: true;
  /** Category of the failure */
  kind: "rate-limit" | "offline" | "http" | "unknown";
  /** HTTP status when the server answered */
  status?: number;
  /** When the rate limit resets, in ms since the epoch */
  resetAt?: number;
}
