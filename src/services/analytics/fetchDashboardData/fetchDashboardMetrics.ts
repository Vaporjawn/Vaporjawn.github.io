import type { DashboardMetrics, PageViewDocument, AnalyticsEventDocument } from "../types";
import { getFirestoreDB } from "../../../backend/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { COLLECTIONS } from "../types";
import { getDateRange } from "./getDateRange";
import { calculateMetrics } from "./calculateMetrics";

/**
 * Fetch dashboard metrics from Firestore
 * @param days - Number of days to analyze (default: 30)
 * @returns Dashboard metrics data
 */
export const fetchDashboardMetrics = async (days: number = 30): Promise<DashboardMetrics> => {
  try {
    const db = getFirestoreDB();
    const { start, end } = getDateRange(days);

    // Fetch page views
    const pageViewsRef = collection(db, COLLECTIONS.PAGE_VIEWS);
    const pageViewsQuery = query(
      pageViewsRef,
      where("timestamp", ">=", start),
      where("timestamp", "<=", end)
    );
    const pageViewsSnapshot = await getDocs(pageViewsQuery);
    const pageViews = pageViewsSnapshot.docs.map((doc) => doc.data() as PageViewDocument);

    // Fetch events
    const eventsRef = collection(db, COLLECTIONS.EVENTS);
    const eventsQuery = query(
      eventsRef,
      where("timestamp", ">=", start),
      where("timestamp", "<=", end)
    );
    const eventsSnapshot = await getDocs(eventsQuery);
    const events = eventsSnapshot.docs.map((doc) => doc.data() as AnalyticsEventDocument);

    // Calculate metrics
    const metrics = calculateMetrics(pageViews, events, days);

    console.log("[Analytics] Dashboard metrics fetched successfully");
    return metrics;
  } catch (error) {
    console.error("[Analytics] Failed to fetch dashboard metrics:", error);
    throw error;
  }
};
