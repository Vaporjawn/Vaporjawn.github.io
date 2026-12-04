import { type Analytics } from "firebase/analytics";
import { analyticsInstanceRef } from "./analyticsInstanceRef";

/**
 * Get the initialized Analytics instance
 * @returns Analytics instance or null if not initialized
 */
export const getFirebaseAnalytics = (): Analytics | null => {
  return analyticsInstanceRef.current;
};
