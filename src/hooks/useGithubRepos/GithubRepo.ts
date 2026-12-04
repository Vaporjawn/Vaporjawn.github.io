export interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  description?: string;
  htmlUrl: string;
  homepage?: string | null;
  stargazersCount: number;
  forksCount: number;
  language?: string | null;
  topics?: string[];
  updatedAt: string; // ISO timestamp
  pushedAt?: string; // last push
  createdAt?: string; // ISO timestamp
  archived?: boolean;
  /** SPDX id such as "MIT"; absent when GitHub reports no license or "NOASSERTION". */
  licenseSpdx?: string;
  sizeKb?: number;
  openIssuesCount?: number;
}
