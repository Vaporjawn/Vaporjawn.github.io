import type { PageViewDocument, AnalyticsEventDocument, DashboardMetrics, TrafficSource, DeviceType } from "../types";

/**
 * Calculate dashboard metrics from raw data
 * @param pageViews - Page view documents
 * @param events - Analytics event documents
 * @param days - Number of days analyzed
 * @returns Calculated dashboard metrics
 */
export const calculateMetrics = (
  pageViews: PageViewDocument[],
  events: AnalyticsEventDocument[],
  _days: number
): DashboardMetrics => {
  // Unique visitors (unique sessionIds)
  const uniqueSessions = new Set(pageViews.map((pv) => pv.sessionId));
  const uniqueVisitors = uniqueSessions.size;

  // Calculate bounce rate (sessions with only 1 page view)
  const sessionPageCounts = new Map<string, number>();
  pageViews.forEach((pv) => {
    sessionPageCounts.set(pv.sessionId, (sessionPageCounts.get(pv.sessionId) || 0) + 1);
  });
  const bouncedSessions = Array.from(sessionPageCounts.values()).filter(
    (count) => count === 1
  ).length;
  const bounceRate = uniqueVisitors > 0 ? (bouncedSessions / uniqueVisitors) * 100 : 0;

  // Calculate session durations
  const sessionTimes = new Map<string, { first: number; last: number }>();
  pageViews.forEach((pv) => {
    const timestamp = pv.timestamp.toMillis();
    const existing = sessionTimes.get(pv.sessionId);

    if (!existing) {
      sessionTimes.set(pv.sessionId, { first: timestamp, last: timestamp });
    } else {
      sessionTimes.set(pv.sessionId, {
        first: Math.min(existing.first, timestamp),
        last: Math.max(existing.last, timestamp),
      });
    }
  });

  const sessionDurations = Array.from(sessionTimes.values()).map(
    (times) => (times.last - times.first) / 1000
  );
  const avgSessionDuration =
    sessionDurations.length > 0
      ? sessionDurations.reduce((sum, dur) => sum + dur, 0) / sessionDurations.length
      : 0;

  // Count events by type
  const contactForms = events.filter((e) => e.type === "contact_submit").length;
  const projectViews = events.filter((e) => e.type === "project_view").length;
  const socialClicks = events.filter((e) => e.type === "social_click").length;
  const blogReads = events.filter((e) => e.type === "blog_read").length;

  // Top pages
  const pageCounts = new Map<string, number>();
  pageViews.forEach((pv) => {
    pageCounts.set(pv.path, (pageCounts.get(pv.path) || 0) + 1);
  });
  const topPages = Array.from(pageCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([page, views]) => ({ page, views }));

  // Traffic sources
  const sourceCounts = new Map<TrafficSource, number>();
  pageViews.forEach((pv) => {
    sourceCounts.set(pv.trafficSource, (sourceCounts.get(pv.trafficSource) || 0) + 1);
  });
  const trafficSources = Array.from(sourceCounts.entries()).map(([source, value]) => ({
    source,
    value,
  }));

  // Device breakdown (calculate percentages)
  const deviceCounts = new Map<DeviceType, number>();
  pageViews.forEach((pv) => {
    deviceCounts.set(pv.deviceType, (deviceCounts.get(pv.deviceType) || 0) + 1);
  });
  const totalViews = pageViews.length;
  const deviceBreakdown = Array.from(deviceCounts.entries()).map(([device, count]) => ({
    device,
    percentage: totalViews > 0 ? (count / totalViews) * 100 : 0,
  }));

  // Page views trend (group by date)
  const viewsByDate = new Map<string, number>();
  const sessionsByDate = new Map<string, Set<string>>();
  pageViews.forEach((pv) => {
    const [date] = new Date(pv.timestamp.toMillis()).toISOString().split("T");
    viewsByDate.set(date, (viewsByDate.get(date) || 0) + 1);
    const sessions = sessionsByDate.get(date) ?? new Set<string>();
    sessions.add(pv.sessionId);
    sessionsByDate.set(date, sessions);
  });
  const pageViewsTrend = Array.from(viewsByDate.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, views]) => ({
      date,
      views,
      visitors: sessionsByDate.get(date)?.size ?? 0,
    }));

  return {
    overview: {
      pageViews: pageViews.length,
      uniqueVisitors,
      avgSessionDuration: Math.round(avgSessionDuration),
      bounceRate: Math.round(bounceRate * 10) / 10, // Round to 1 decimal
      contactForms,
      projectViews,
      socialClicks,
      blogReads,
    },
    pageViewsTrend,
    topPages,
    trafficSources,
    deviceBreakdown,
  };
};
