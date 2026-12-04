/**
 * Picks a value only when it is one of the allowed options, otherwise the default.
 *
 * @param raw Raw value, e.g. a URL query parameter.
 * @param allowed Allowed options.
 * @param fallback Value returned when raw is missing or not allowed.
 */
export const pickAllowed = <T extends string>(
  raw: string | null,
  allowed: readonly T[],
  fallback: T
): T => (allowed.includes(raw as T) ? (raw as T) : fallback);
