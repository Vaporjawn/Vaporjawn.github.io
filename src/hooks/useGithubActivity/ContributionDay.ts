/** One day of contributions from the build-time snapshot. */
export interface ContributionDay {
  /** Calendar date as YYYY-MM-DD */
  date: string;
  /** Number of contributions that day */
  count: number;
}
