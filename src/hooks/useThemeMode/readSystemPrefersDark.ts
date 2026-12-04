import { DARK_SCHEME_QUERY } from "./DARK_SCHEME_QUERY";

/**
 * Tells whether the operating system currently prefers a dark colour scheme.
 *
 * @returns True when it does; false when it does not or when matchMedia is unavailable
 */
export const readSystemPrefersDark = (): boolean =>
  typeof window.matchMedia === "function" &&
  window.matchMedia(DARK_SCHEME_QUERY).matches;
