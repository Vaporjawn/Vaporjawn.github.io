// ---------------- Types ----------------
export interface GithubEventRaw {
  id: string;
  type: string;
  created_at: string;
  repo?: { name: string; url: string };
  actor?: { login: string; avatar_url?: string; url?: string };
  // Partial payload shape for event types we normalize; unknown fields ignored.
  payload?: {
    // PushEvent. GitHub's public events feed no longer includes `commits`, only the refs and shas.
    commits?: { message?: string }[];
    ref?: string;
    head?: string;
    before?: string;
    // PR
    action?: string;
    number?: number;
    pull_request?: {
      number?: number;
      merged?: boolean;
      html_url?: string;
    };
    // Release
    release?: { tag_name?: string; html_url?: string };
    // Fork
    forkee?: { html_url?: string };
    // Issues / Comments
    issue?: { number?: number; html_url?: string };
    comment?: { html_url?: string };
  };
}
