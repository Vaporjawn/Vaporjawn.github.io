import type { UnifiedProject } from "./UnifiedProject";

/** Props shared by the animated card grid and the collections group that wraps one. */
export interface ProjectsCardGridProps {
  projects: UnifiedProject[];
  isFeatured: (project: UnifiedProject) => boolean;
  canToggleFeatured: boolean;
  onToggleFeatured: (project: UnifiedProject) => void;
  /** Lowercase search terms to highlight. */
  highlightTerms: string[];
  activeTags: string[];
  onToggleTag: (tag: string) => void;
  onOpenDetails: (project: UnifiedProject) => void;
}
