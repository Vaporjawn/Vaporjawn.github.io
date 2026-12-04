import type { ProjectViewMode } from "../types/ProjectFilters";

/** Every view the projects page can show. */
export const VIEW_MODES: readonly ProjectViewMode[] = [
  "cards",
  "table",
  "compact",
];

/** View used when neither the URL nor localStorage names one. */
export const DEFAULT_VIEW: ProjectViewMode = "cards";

/** localStorage key remembering the last chosen view. */
export const VIEW_STORAGE_KEY = "projects-view-mode";
