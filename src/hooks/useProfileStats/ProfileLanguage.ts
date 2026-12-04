/** One language in the profile's lines-of-code breakdown. */
export interface ProfileLanguage {
  name: string;
  /** Non-blank lines of code in this language across all repositories. */
  lines: number;
  /** Share of all lines, as a percentage rounded to two decimals. */
  percent: number;
  /** `#rrggbb` colour from WakaTime's language list, or null when it has none. */
  color: string | null;
}
