import type { AnalyticsEventDocument } from "../types";
import { getFirestoreDB } from "../../../backend/firebase";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { COLLECTIONS } from "../types";

/**
 * Get recent events
 * @param count - Number of recent events to fetch
 * @returns Recent analytics event documents
 */
export const getRecentEvents = async (
  count: number = 100
): Promise<AnalyticsEventDocument[]> => {
  try {
    const db = getFirestoreDB();
    const eventsRef = collection(db, COLLECTIONS.EVENTS);
    const recentQuery = query(eventsRef, orderBy("timestamp", "desc"), limit(count));

    const snapshot = await getDocs(recentQuery);
    return snapshot.docs.map((doc) => doc.data() as AnalyticsEventDocument);
  } catch (error) {
    console.error("[Analytics] Failed to fetch recent events:", error);
    throw error;
  }
};
