/**
 * Reads the SPDX id from a GitHub API `license` object. Returns undefined for a missing license
 * and for GitHub's "NOASSERTION" placeholder, and never trusts a non-string value.
 *
 * @param license The `license` field of a repository record.
 */
export const readLicenseSpdx = (
  license: { spdx_id?: string | null } | null | undefined
): string | undefined => {
  const id = license?.spdx_id;
  if (typeof id !== "string" || id === "" || id === "NOASSERTION")
    return undefined;
  return id;
};
