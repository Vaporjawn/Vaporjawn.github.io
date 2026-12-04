import type { ContributionDay } from "./ContributionDay";
import type { GithubActivityItem } from "./GithubActivityItem";

/** Everything the Activity page needs from GitHub in one object. */
export interface ActivityData {
  /** GitHub events, newest first */
  events: GithubActivityItem[];
  /** Daily contribution counts, empty when no snapshot is available */
  contributions: ContributionDay[];
  /** ISO time the snapshot was generated, null when data came from the live API only */
  snapshotGeneratedAt: string | null;
}
