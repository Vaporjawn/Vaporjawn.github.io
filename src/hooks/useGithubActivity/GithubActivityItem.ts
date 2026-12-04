import type { GithubActivityKind } from "./GithubActivityKind";

export interface GithubActivityItem {
  id: string;
  kind: GithubActivityKind;
  repo: string;
  message: string;
  createdAt: string; // ISO
  url?: string; // target URL (repo, PR, issue, release)
}
