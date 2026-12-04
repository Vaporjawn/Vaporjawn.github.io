/**
 * Type definitions for the Activity page components
 * @module components/activity/types
 */

import type { SvgIconComponent } from "@mui/icons-material";

/** Every kind of event the activity timeline can show. */
export type ActivityKind =
  | "push"
  | "pr-open"
  | "pr-merge"
  | "pr-close"
  | "release"
  | "fork"
  | "star"
  | "issue-open"
  | "issue-close"
  | "issue-comment"
  | "npm-publish"
  | "blog-post"
  | "other";

/** Where an event came from. */
export type ActivitySource = "GitHub" | "npm" | "Blog";

/** One entry on the activity timeline, whatever its source. */
export interface ActivityEvent {
  /** Unique identifier for the event */
  id: string;
  /** ISO timestamp when the event occurred */
  createdAt: string;
  /** Human-readable message describing the event */
  message: string;
  /** What happened */
  kind: ActivityKind;
  /** Which system the event came from */
  source: ActivitySource;
  /** Repository (owner/name) or npm package name the event belongs to */
  repo?: string;
  /** Link to the event (PR, commit, release, post) */
  url?: string;
  /** True when `url` is a route on this site rather than an external link */
  internal?: boolean;
}

/** One day of contributions from the build-time snapshot. */
export type { ContributionDay } from "../../hooks/useGithubActivity/ContributionDay";

/** Display metadata for one event kind. */
export interface KindMeta {
  /** Short label used by chips and group rows */
  label: string;
  /** MUI icon shown on timeline rows */
  Icon: SvgIconComponent;
  /** Theme palette color name used for the icon and chip */
  color: "primary" | "secondary" | "success" | "warning" | "info" | "error" | "default";
  /** Whether the kind is shown before any filter is chosen */
  defaultVisible: boolean;
}

/** The filters on the activity feed. They live in the page URL. */
export interface ActivityFilters {
  /** Explicit set of visible kinds, or null to use each kind's default */
  kinds: ActivityKind[] | null;
  /** Restrict to one source */
  source: "all" | ActivitySource;
  /** Restrict to one repository (owner/name), empty for all */
  repo: string;
  /** Free-text search over message and repository */
  query: string;
}

/** A run of events collapsed into one timeline row, or a single event. */
export type TimelineItem =
  | { type: "single"; id: string; event: ActivityEvent }
  | { type: "group"; id: string; kind: ActivityKind; repo?: string; events: ActivityEvent[] };

/** All timeline items that happened on one local calendar day. */
export interface TimelineDay {
  /** Local calendar date as YYYY-MM-DD */
  day: string;
  /** Items of the day, newest first */
  items: TimelineItem[];
}

/** Numbers shown in the summary strip. Null means the source has no data. */
export interface ActivitySummary {
  /** ISO time of the newest event, null when there are none */
  lastActivityAt: string | null;
  /** Number of events in the loaded window */
  eventCount: number | null;
  /** ISO time of the oldest event, start of the window */
  windowSince: string | null;
  /** Distinct GitHub repositories touched */
  repoCount: number | null;
  /** Number of npm packages tracked */
  packageCount: number | null;
  /** Sum of weekly downloads across packages, null when none is known */
  weeklyDownloads: number | null;
  /** Merged pull requests in the window */
  prsMerged: number | null;
}

/** Props for the NpmSection component. */
export interface NpmSectionProps {
  /** Array of npm packages to display */
  packages: Array<{
    name: string;
    version: string;
    description?: string;
    publishedAt?: string;
    npmUrl?: string;
    weeklyDownloads?: number;
  }>;
  /** True while there is no data yet */
  loading: boolean;
  /** Error message if the latest fetch failed */
  error: string | null;
  /** Retries the fetch from the error banner */
  onRetry: () => void;
  /** URL to the npm profile page */
  profileUrl: string;
}

/** Props for the ActivityFeed component. */
export interface ActivityFeedProps {
  /** Every loaded event from all sources */
  events: ActivityEvent[];
  /** True while there is no data yet */
  loading: boolean;
  /** Error message if the latest fetch failed */
  error: string | null;
  /** Retries the fetch from the error banner */
  onRetry: () => void;
  /** Current filters */
  filters: ActivityFilters;
  /** Called with the next filters */
  onFiltersChange: (next: ActivityFilters) => void;
}
