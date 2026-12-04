/**
 * Devpost project normalized shape.
 * NOTE: We rely on scraping public Devpost profile HTML (no official API).
 * This is brittle; selectors are guarded and failures degrade gracefully.
 */
export interface DevpostProject {
  id: string;               // slug extracted from /software/{slug}
  title: string;            // project title text
  summary?: string;         // short blurb/description if parsable
  projectUrl: string;       // absolute https://devpost.com/software/{slug}
  likes?: number;           // heart count (♥)
  comments?: number;        // comment count (💬)
  badges?: string[];        // any award / badge texts if discoverable
  tags?: string[];          // technology tags if available
  hackathons?: string[];    // associated hackathon names if found
  updatedAt?: string;       // ISO date if inferable (often unavailable)
}
