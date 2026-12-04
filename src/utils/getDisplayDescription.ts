/** Placeholder the projects page assigns to a GitHub repo that has no description. */
const GITHUB_PLACEHOLDER_DESCRIPTION = "GitHub repository";

/** Text shown on a project card when there is nothing real to describe it. */
const EMPTY_DESCRIPTION_TEXT = "No description provided yet.";

/**
 * Cleans a project description for display.
 *
 * Removes Unicode replacement characters (U+FFFD, left behind when a GitHub
 * repo description was saved with broken encoding) and stray `**` markdown
 * markers, collapses whitespace, and swaps an empty description or the
 * generic "GitHub repository" placeholder for a clear "no description" line.
 *
 * @param description - Raw description from GitHub, npm, Devpost or portfolio data.
 * @returns A trimmed, display-safe description, never an empty string.
 */
export const getDisplayDescription = (description?: string | null): string => {
  const cleaned = (description ?? "")
    .replace(/�/g, "")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned === "" || cleaned === GITHUB_PLACEHOLDER_DESCRIPTION) {
    return EMPTY_DESCRIPTION_TEXT;
  }
  return cleaned;
};

export default getDisplayDescription;
