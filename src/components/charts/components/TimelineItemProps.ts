export interface TimelineItemProps {
  /** Unique identifier for the timeline event */
  id: string;
  /** Display date or date range */
  date: string;
  /** Event title (job position, degree, achievement name) */
  title: string;
  /** Organization or institution name */
  organization: string;
  /** Detailed description of the event */
  description: string;
  /** Type of timeline event determining icon and color */
  type: "work" | "education" | "achievement";
  /** Optional array of technology tags to display */
  technologies?: string[];
  /** Animation delay multiplier for staggered entrance */
  delay: number;
}
