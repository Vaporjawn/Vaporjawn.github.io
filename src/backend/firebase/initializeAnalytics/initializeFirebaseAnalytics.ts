import type { FirebaseApp } from "firebase/app";
import { type Analytics, getAnalytics } from "firebase/analytics";
import { analyticsInstanceRef } from "./analyticsInstanceRef";

/**
 * Initialize Firebase Analytics
 * @param app - Firebase app instance
 * @returns Analytics instance or null if not supported
 */
export const initializeFirebaseAnalytics = (app: FirebaseApp): Analytics | null => {
  if (analyticsInstanceRef.current) {
    return analyticsInstanceRef.current;
  }

  // Only initialize in browser environment
  if (typeof window === "undefined") {
    console.warn("[Firebase Analytics] Not available in server environment");
    return null;
  }

  try {
    analyticsInstanceRef.current = getAnalytics(app);
    console.log("[Firebase Analytics] Initialized successfully");
    return analyticsInstanceRef.current;
  } catch (error) {
    console.error("[Firebase Analytics] Failed to initialize:", error);
    return null;
  }
};
