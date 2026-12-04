import { PROFILE_STATS_URL } from "./PROFILE_STATS_URL";
import { isProfileStats } from "./isProfileStats";
import type { ProfileStats } from "./ProfileStats";

/**
 * Downloads the published profile numbers.
 *
 * @throws {Error} When the request fails or the file does not have the expected shape.
 */
export const fetchProfileStats = async (): Promise<ProfileStats> => {
  const response = await fetch(PROFILE_STATS_URL, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Profile stats request failed: ${response.status}`);
  }
  const body: unknown = await response.json();
  if (!isProfileStats(body)) {
    throw new Error("Profile stats file has an unexpected shape.");
  }
  return body;
};
