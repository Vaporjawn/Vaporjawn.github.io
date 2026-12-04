import { isFirebaseInitialized, getFirestoreDB } from "../../../backend/firebase";
import { getSessionId, detectDeviceType, classifyTrafficSource, sanitizePath } from "../utils";
import type { PageViewDocument } from "../types";
import { type FieldValue, serverTimestamp, addDoc, collection } from "firebase/firestore";
import { COLLECTIONS } from "../types";

/**
 * Log a page view event to Firestore
 * @param path - Page path
 * @param title - Page title
 * @returns Promise that resolves when logged
 */
export const logPageView = async (path: string, title: string): Promise<void> => {
  // Skip quietly when Firebase never initialized (e.g. no VITE_FIREBASE_* configured)
  // instead of attempting-and-catching on every single page navigation — this is what
  // was producing a fresh console error on every page load in production.
  if (!isFirebaseInitialized()) return;

  try {
    const db = getFirestoreDB();
    const sessionId = getSessionId();
    const deviceType = detectDeviceType();
    const trafficSource = classifyTrafficSource(document.referrer);

    const pageViewData: Omit<PageViewDocument, "timestamp"> & { timestamp: FieldValue } = {
      timestamp: serverTimestamp(),
      path: sanitizePath(path),
      title,
      sessionId,
      referrer: document.referrer || undefined,
      deviceType,
      trafficSource,
    };

    await addDoc(collection(db, COLLECTIONS.PAGE_VIEWS), pageViewData);

    console.log("[Analytics] Page view logged:", path);
  } catch (error) {
    console.error("[Analytics] Failed to log page view:", error);
    // Don't throw - analytics failures shouldn't break the app
  }
};
