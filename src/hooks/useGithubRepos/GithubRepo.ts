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
}
