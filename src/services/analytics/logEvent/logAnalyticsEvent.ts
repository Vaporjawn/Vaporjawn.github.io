import type { EventType, AnalyticsEventDocument } from "../types";
import { isFirebaseInitialized, getFirestoreDB } from "../../../backend/firebase";
import { getSessionId } from "../utils";
import { type FieldValue, serverTimestamp, addDoc, collection } from "firebase/firestore";
import { COLLECTIONS } from "../types";

/**
 * Log a generic analytics event to Firestore
 * @param type - Event type
 * @param label - Event label
 * @param metadata - Additional event metadata
 * @returns Promise that resolves when logged
 */
export const logAnalyticsEvent = async (
  type: EventType,
  label: string,
  metadata?: Record<string, unknown>
): Promise<void> => {
  // Skip quietly when Firebase never initialized — see logPageView above.
  if (!isFirebaseInitialized()) return;

  try {
    const db = getFirestoreDB();
    const sessionId = getSessionId();

    const eventData: Omit<AnalyticsEventDocument, "timestamp"> & { timestamp: FieldValue } = {
      timestamp: serverTimestamp(),
      type,
      label,
      sessionId,
      metadata,
    };

    await addDoc(collection(db, COLLECTIONS.EVENTS), eventData);

    console.log("[Analytics] Event logged:", type, label);
  } catch (error) {
    console.error("[Analytics] Failed to log event:", error);
    // Don't throw - analytics failures shouldn't break the app
  }
};
