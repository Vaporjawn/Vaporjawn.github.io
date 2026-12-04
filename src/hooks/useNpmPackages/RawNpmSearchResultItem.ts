// ---------------- Types ----------------
export interface RawNpmSearchResultItem {
  package: {
    name: string;
    version: string;
    description?: string;
    date?: string; // publish date
    links: {
      npm?: string;
      homepage?: string;
      repository?: string;
      bugs?: string;
    };
    keywords?: string[];
    publisher?: {
      username: string;
    };
    maintainers?: { username: string }[];
  };
  score?: {
    final: number;
  };
  searchScore?: number;
}
