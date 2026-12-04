import { fetchJson } from "../activityFetch/fetchJson";

/**
 * Loads a package's daily download counts for the last month from the npm downloads API.
 *
 * @param pkgName - Package name, scoped names included
 * @returns Daily counts, oldest first
 */
export const fetchNpmDownloadsRange = async (pkgName: string): Promise<number[]> => {
  const path = pkgName.split("/").map(encodeURIComponent).join("/");
  const json = (await fetchJson(
    `https://api.npmjs.org/downloads/range/last-month/${path}`,
    "npm downloads"
  )) as { downloads?: Array<{ downloads?: number }> };
  return (json.downloads ?? []).map((d) => (typeof d.downloads === "number" ? d.downloads : 0));
};
