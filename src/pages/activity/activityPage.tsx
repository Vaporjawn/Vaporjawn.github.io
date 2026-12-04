/**
 * Activity Page
 * Unified timeline of open-source work across GitHub, npm and the blog
 * @module pages/activity/activityPage
 */

import React, { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import RefreshIcon from "@mui/icons-material/Refresh";
import toast, { Toaster } from "react-hot-toast";

import { describeActivityError } from "../../hooks/activityFetch";
import { useGithubActivity } from "../../hooks/useGithubActivity";
import { useNpmPackages, useNpmVersionEvents } from "../../hooks/useNpmPackages";
import { getAllBlogPosts } from "../../utils/blogLoader";
import { ActivityFeed } from "../../components/activity/ActivityFeed";
import { ContributionCalendar } from "../../components/activity/ContributionCalendar";
import { FreshnessLine } from "../../components/activity/FreshnessLine";
import { NpmSection } from "../../components/activity/NpmSection";
import { SummaryStrip } from "../../components/activity/SummaryStrip";
import { GITHUB_PROFILE_URL, NPM_PROFILE_URL } from "../../components/activity/constants";
import type { ActivityFilters } from "../../components/activity/types";
import {
  blogPostsToEvents,
  buildFilterParams,
  mergeActivityEvents,
  parseActivityFilters,
} from "../../components/activity/utils";
import PullToRefresh from "../../components/PullToRefresh";
import SEO from "../../components/SEO/SEO";

/**
 * Activity page component
 * Shows what has been shipped lately: a summary, the contribution calendar, npm packages and a filterable timeline of GitHub, npm and blog events.
 *
 * @returns React component
 */
const ActivityPage: React.FC = () => {
  const github = useGithubActivity();
  const npm = useNpmPackages();
  const versionEvents = useNpmVersionEvents(npm.packages);
  const blogEvents = useMemo(() => blogPostsToEvents(getAllBlogPosts()), []);

  const events = useMemo(
    () => mergeActivityEvents({ github: github.events, packages: npm.packages, versionEvents, blogEvents }),
    [github.events, npm.packages, versionEvents, blogEvents]
  );

  // Filters live in the URL so a filtered view can be linked and survives a reload.
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseActivityFilters(params), [params]);
  const handleFiltersChange = useCallback(
    (next: ActivityFilters) => setParams(buildFilterParams(next), { replace: true }),
    [setParams]
  );

  const { refresh: refreshGithub } = github;
  const { refresh: refreshNpm } = npm;

  // Refresh both sources; report success only when both worked, otherwise say what failed.
  const handleRefresh = useCallback(async () => {
    const results = await Promise.allSettled([refreshGithub(), refreshNpm()]);
    const names = ["GitHub", "npm"];
    const failedIndex = results.findIndex((r) => r.status === "rejected");
    if (failedIndex === -1) {
      toast.success("Activity refreshed");
      return;
    }
    const failure = results[failedIndex] as PromiseRejectedResult;
    toast.error(describeActivityError(failure.reason, undefined, names[failedIndex]));
  }, [refreshGithub, refreshNpm]);

  const retryGithub = useCallback(() => {
    refreshGithub().catch(() => undefined);
  }, [refreshGithub]);
  const retryNpm = useCallback(() => {
    refreshNpm().catch(() => undefined);
  }, [refreshNpm]);

  const updatedAt = [github.dataUpdatedAt, npm.dataUpdatedAt].filter(Boolean).sort((a, b) => a - b)[0] ?? null;

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <Toaster />
      <SEO
        title="Activity - Victor Williams"
        description="What Victor Williams has shipped lately: releases, merged pull requests, npm publishes and blog posts across GitHub, npm and this site."
        type="website"
        keywords="GitHub activity, npm packages, open source, releases, contributions"
      />
      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 4, md: 6 } }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Activity
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.75, mb: 2 }}>
          What I have shipped and worked on lately: releases, merged pull requests, npm publishes
          and posts, newest first.
        </Typography>

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", alignItems: "center", mb: 3 }}>
          <Button
            variant="contained"
            size="small"
            startIcon={<RefreshIcon />}
            onClick={() => void handleRefresh()}
            disabled={github.refreshing || npm.refreshing}
          >
            Refresh
          </Button>
          <Chip
            component="a"
            clickable
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            label="GitHub profile"
            icon={<OpenInNewIcon />}
            variant="outlined"
          />
          <Chip
            component="a"
            clickable
            href={NPM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            label="npm profile"
            icon={<OpenInNewIcon />}
            variant="outlined"
          />
          <FreshnessLine updatedAt={updatedAt} />
        </Stack>

        <Stack spacing={3}>
          <SummaryStrip
            events={events}
            packages={npm.packages}
            loading={github.loading && npm.loading}
            githubFailed={Boolean(github.error)}
            npmFailed={Boolean(npm.error)}
          />
          <ContributionCalendar days={github.contributions} />
          <NpmSection
            packages={npm.packages}
            loading={npm.loading}
            error={npm.error}
            onRetry={retryNpm}
            profileUrl={NPM_PROFILE_URL}
          />
          <ActivityFeed
            events={events}
            loading={github.loading}
            error={github.error}
            onRetry={retryGithub}
            filters={filters}
            onFiltersChange={handleFiltersChange}
          />
        </Stack>
      </Box>
    </PullToRefresh>
  );
};

export default ActivityPage;
