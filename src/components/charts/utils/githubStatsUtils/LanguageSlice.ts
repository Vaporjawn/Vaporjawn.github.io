export interface LanguageSlice {
  /** Language name (or "Other" for the long tail, only when `maxSlices` is
   *  passed explicitly — every language gets its own slice by default) */
  name: string;
  /** Repo count in this language — Recharts derives slice percentages from
   *  the proportion between slices, so raw counts (not pre-computed
   *  percentages) keep the numbers honest and avoid double-rounding. */
  value: number;
  color: string;
}
