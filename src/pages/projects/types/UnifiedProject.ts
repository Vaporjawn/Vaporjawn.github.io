/**
 * A project merged and de-duplicated across the portfolio JSON, GitHub repos,
 * npm packages and Devpost. One card or table row may carry several platform
 * facets.
 */
export interface UnifiedProject {
  /** Stable key derived from the preferred source (github repo id, portfolio id, or fallback slug). */
  id: string;
  title: string;
  description: string;
  status?: string;
  category?: string;
  technologies?: string[];
  featured?: boolean;
  /** Primary language reported by GitHub. */
  language?: string;
  /** GitHub topics. */
  topics?: string[];
  /** Longer portfolio write-up shown in the detail drawer and spotlight. */
  longDescription?: string;
  /** Preview image URL (https only). */
  image?: string;
  /** Repository creation time (ISO). */
  createdAt?: string;
  archived?: boolean;
  /** SPDX license id, e.g. "MIT". */
  license?: string;
  forks?: number;
  openIssues?: number;

  github?: {
    url: string;
    stars?: number;
    homepage?: string;
    pushedAt?: string;
    updatedAt?: string;
  };
  npm?: {
    name: string;
    url?: string;
    version?: string;
    repository?: string;
    downloadsPerWeek?: number;
    publishedAt?: string;
    homepage?: string;
  };
  devpost?: {
    url: string;
    likes?: number;
    comments?: number;
    updatedAt?: string;
  };

  liveUrl?: string;
  homepage?: string;

  stars?: number;
  downloadsPerWeek?: number;
  likes?: number;
  comments?: number;

  /** Latest of all known timestamps. */
  lastActivityAt?: string;
  /** Contributing sources, kept for transparency and debugging. */
  sources: string[];
}
