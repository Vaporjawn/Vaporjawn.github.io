/**
 * Activity Module Exports
 * Barrel file for all activity-related components, types, utilities, and constants
 * @module components/activity
 */

// Type exports
export type {
  ActivityEvent,
  ActivityFeedProps,
  ActivityFilters,
  ActivityKind,
  ActivitySource,
  ActivitySummary,
  ContributionDay,
  KindMeta,
  NpmSectionProps,
  TimelineDay,
  TimelineItem,
} from "./types";

// Constant exports
export { FEED_PAGE_SIZE, GITHUB_PROFILE_URL, NPM_PROFILE_URL } from "./constants";
export { ALL_KINDS, KIND_META } from "./kindMeta";

// Utility exports
export { relativeTime } from "./utils";

// Component exports
export { ActivityErrorBanner } from "./ActivityErrorBanner";
export { ActivityFeed } from "./ActivityFeed";
export { ActivityFilterBar } from "./ActivityFilterBar";
export { ActivitySkeletonRows } from "./ActivitySkeletonRows";
export { ContributionCalendar } from "./ContributionCalendar";
export { FreshnessLine } from "./FreshnessLine";
export { NpmDownloadsSparkline } from "./NpmDownloadsSparkline";
export { NpmSection } from "./NpmSection";
export { SummaryStrip } from "./SummaryStrip";
export { SummaryTile } from "./SummaryTile";
export { Timeline } from "./Timeline";
