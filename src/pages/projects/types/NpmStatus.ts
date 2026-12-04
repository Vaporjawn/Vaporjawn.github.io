/**
 * Whether the npm package data has arrived: still loading, failed with nothing to show, or available.
 * Totals built from npm data must not read as 0 until the status is "ok".
 */
export type NpmStatus = "loading" | "failed" | "ok";
