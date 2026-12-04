import {
  DEFAULT_VIEW,
  VIEW_MODES,
  VIEW_STORAGE_KEY,
} from "../constants/viewModes";
import type { ProjectViewMode } from "../types/ProjectFilters";
import { pickAllowed } from "./pickAllowed";

/**
 * Reads the last chosen view from localStorage. Blocked storage or an unknown value gives the default.
 */
export const readStoredView = (): ProjectViewMode => {
  try {
    return pickAllowed(
      window.localStorage.getItem(VIEW_STORAGE_KEY),
      VIEW_MODES,
      DEFAULT_VIEW
    );
  } catch {
    return DEFAULT_VIEW;
  }
};
