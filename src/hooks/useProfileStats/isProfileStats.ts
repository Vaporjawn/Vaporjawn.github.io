import type { ProfileStats } from "./ProfileStats";

/**
 * Checks a downloaded JSON value has the shape of {@link ProfileStats} before the page trusts it,
 * since the file lives in another repository.
 *
 * @param value Parsed JSON of unknown shape.
 */
export const isProfileStats = (value: unknown): value is ProfileStats => {
  /** True when `item` is a number that is finite and not negative. */
  const isCount = (item: unknown): item is number =>
    typeof item === "number" && Number.isFinite(item) && item >= 0;
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  const repositories = record.repositories as
    Record<string, unknown> | undefined;
  if (
    typeof record.updatedAt !== "string" ||
    !isCount(record.totalLines) ||
    !isCount(record.repositoryCount) ||
    !repositories ||
    !isCount(repositories.public) ||
    !isCount(repositories.private) ||
    !isCount(repositories.total) ||
    !isCount(repositories.stars) ||
    !isCount(repositories.forks) ||
    !Array.isArray(record.languages)
  ) {
    return false;
  }
  return record.languages.every((language) => {
    if (typeof language !== "object" || language === null) return false;
    const item = language as Record<string, unknown>;
    return (
      typeof item.name === "string" &&
      isCount(item.lines) &&
      isCount(item.percent) &&
      (item.color === null || /^#[0-9a-fA-F]{6}$/.test(String(item.color)))
    );
  });
};
