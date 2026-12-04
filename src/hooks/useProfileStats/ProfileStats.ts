import type { ProfileLanguage } from "./ProfileLanguage";

/**
 * Aggregate profile numbers published by the Vaporjawn profile repository's daily Action
 * (`assets/profile-stats.json`). They include private repositories, which the public GitHub API
 * cannot see without a token; only totals are published, never private repository names.
 */
export interface ProfileStats {
  /** ISO time the Action produced these numbers. */
  updatedAt: string;
  /** Lines of code across all counted repositories, docs and data files excluded. */
  totalLines: number;
  /** Repositories counted for the line totals. */
  repositoryCount: number;
  /** Non-fork repositories owned by the account, with stars and forks summed over all of them. */
  repositories: {
    public: number;
    private: number;
    total: number;
    stars: number;
    forks: number;
  };
  /** Languages, largest first. */
  languages: ProfileLanguage[];
}
