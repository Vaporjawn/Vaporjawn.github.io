import type { GithubRepo } from "./GithubRepo";

export interface CacheEnvelope {
  fetchedAt: number;
  repos: GithubRepo[];
  version: number;
}
