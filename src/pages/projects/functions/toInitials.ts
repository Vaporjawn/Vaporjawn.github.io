/**
 * Up to two initials from a project name, e.g. "awesome-genealogy-dev" gives "AG".
 *
 * @param title Project name.
 */
export const toInitials = (title: string): string =>
  title
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("") || "?";
