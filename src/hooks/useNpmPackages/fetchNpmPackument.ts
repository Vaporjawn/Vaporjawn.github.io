import { fetchJson } from "../activityFetch/fetchJson";

/**
 * Loads the publish times of every version of a package from the npm registry (the "time" map of its packument).
 *
 * @param pkgName - Package name
 * @returns Map of version (plus "created" and "modified") to ISO time
 */
export const fetchNpmPackument = async (pkgName: string): Promise<Record<string, string>> => {
  const path = pkgName.split("/").map(encodeURIComponent).join("/");
  const json = (await fetchJson(`https://registry.npmjs.org/${path}`, "npm registry")) as {
    time?: Record<string, string>;
  };
  return json.time ?? {};
};
