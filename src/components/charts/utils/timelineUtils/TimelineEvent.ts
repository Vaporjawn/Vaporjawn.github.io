/**
 * TimelineEvent interface for career timeline display
 */
export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  organization: string;
  description: string;
  type: "work" | "education" | "achievement";
  technologies?: string[];
}
