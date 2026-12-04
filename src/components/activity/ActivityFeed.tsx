import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";

import { ActivityErrorBanner } from "./ActivityErrorBanner";
import { ActivityFilterBar } from "./ActivityFilterBar";
import { ActivitySkeletonRows } from "./ActivitySkeletonRows";
import { FEED_PAGE_SIZE } from "./constants";
import { ALL_KINDS } from "./kindMeta";
import { Timeline } from "./Timeline";
import type { ActivityFeedProps, ActivitySource } from "./types";
import { buildFilterParams, collapseRuns, countKinds, filterEvents, isFiltersActive } from "./utils";

/**
 * The activity feed: filter bar, day-grouped timeline with collapsed runs, a "Show more" button, and clear loading, error and empty states. Existing events stay on screen while a refetch runs or fails.
 *
 * @param props - Events, status, retry callback and filter state
 */
export const ActivityFeed: React.FC<ActivityFeedProps> = ({
  events,
  loading,
  error,
  onRetry,
  filters,
  onFiltersChange,
}) => {
  const filtered = useMemo(() => filterEvents(events, filters), [events, filters]);
  const counts = useMemo(() => countKinds(events, filters), [events, filters]);
  const repos = useMemo(
    () => [...new Set(events.map((e) => e.repo).filter((r): r is string => Boolean(r)))].sort(),
    [events]
  );
  const sources = useMemo(
    () => (["GitHub", "npm", "Blog"] as ActivitySource[]).filter((s) => events.some((e) => e.source === s)),
    [events]
  );
  const items = useMemo(() => collapseRuns(filtered), [filtered]);

  const filtersKey = buildFilterParams(filters).toString();
  const [limit, setLimit] = useState(FEED_PAGE_SIZE);
  useEffect(() => setLimit(FEED_PAGE_SIZE), [filtersKey]);

  const hasEvents = events.length > 0;
  const remaining = items.length - limit;

  return (
    <Paper variant="outlined" component="section" aria-labelledby="activity-feed-heading" sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2 }}>
      <Stack direction="row" sx={{ alignItems: "baseline", justifyContent: "space-between", mb: 1 }}>
        <Typography id="activity-feed-heading" variant="h5" component="h2" sx={{ fontWeight: 600 }}>
          Activity
        </Typography>
        {hasEvents && (
          <Typography variant="caption" color="text.secondary">
            {filtered.length} of {events.length} events
          </Typography>
        )}
      </Stack>

      {error && <ActivityErrorBanner message={error} onRetry={onRetry} />}

      {loading && !hasEvents && <ActivitySkeletonRows label="Loading activity" />}

      {hasEvents && (
        <>
          <ActivityFilterBar filters={filters} counts={counts} repos={repos} sources={sources} onChange={onFiltersChange} />
          {filtered.length > 0 ? (
            <>
              <Timeline items={items.slice(0, limit)} />
              {remaining > 0 && (
                <Box sx={{ textAlign: "center", mt: 1 }}>
                  <Button onClick={() => setLimit((n) => n + FEED_PAGE_SIZE)}>
                    Show {Math.min(FEED_PAGE_SIZE, remaining)} more
                  </Button>
                </Box>
              )}
            </>
          ) : (
            <Box sx={{ py: 3, textAlign: "center" }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {isFiltersActive(filters)
                  ? "No activity matches these filters."
                  : "Everything loaded is hidden by the default filters."}
              </Typography>
              <Button
                onClick={() =>
                  onFiltersChange(
                    isFiltersActive(filters)
                      ? { kinds: null, source: "all", repo: "", query: "" }
                      : { ...filters, kinds: ALL_KINDS }
                  )
                }
              >
                {isFiltersActive(filters) ? "Clear filters" : "Show all kinds"}
              </Button>
            </Box>
          )}
        </>
      )}

      {!loading && !hasEvents && !error && (
        <Typography variant="body2" color="text.secondary">
          No recent activity.
        </Typography>
      )}
    </Paper>
  );
};
