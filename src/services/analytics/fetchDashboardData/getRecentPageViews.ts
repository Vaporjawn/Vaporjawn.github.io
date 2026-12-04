import type { PageViewDocument } from "../types";
import { getFirestoreDB } from "../../../backend/firebase";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { COLLECTIONS } from "../types";

/**
 * Get recent page views
 * @param count - Number of recent views to fetch
 * @returns Recent page view documents
 */
export const getRecentPageViews = async (count: number = 100): Promise<PageViewDocument[]> => {
  try {
    const db = getFirestoreDB();
    const pageViewsRef = collection(db, COLLECTIONS.PAGE_VIEWS);
    const recentQuery = query(pageViewsRef, orderBy("timestamp", "desc"), limit(count));

    const snapshot = await getDocs(recentQuery);
    return snapshot.docs.map((doc) => doc.data() as PageViewDocument);
  } catch (error) {
    console.error("[Analytics] Failed to fetch recent page views:", error);
    throw error;
  }
};
