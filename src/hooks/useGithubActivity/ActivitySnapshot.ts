import type { ContributionDay } from "./ContributionDay";
import type { GithubActivityItem } from "./GithubActivityItem";

/** Shape of public/data/activity.json written at build time. */
export interface ActivitySnapshot {
  /** Format version, currently 1 */
  version: 1;
  /** ISO time the snapshot was generated */
  generatedAt: string;
  /** GitHub events from the last 90 days, newest first */
  events: GithubActivityItem[];
  /** Daily contribution counts for the last year, oldest first */
  contributions: ContributionDay[];
}
