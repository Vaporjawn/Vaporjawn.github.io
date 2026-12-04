import React, { useMemo } from "react";
import { Grid } from "@mui/material";

import type { NpmPackageNormalized } from "../../hooks/useNpmPackages";
import type { ActivityEvent } from "./types";
import { SummaryTile } from "./SummaryTile";
import { relativeTime, summarizeActivity } from "./utils";

interface SummaryStripProps {
  /** Every merged event */
  events: ActivityEvent[];
  /** npm packages */
  packages: NpmPackageNormalized[];
  /** True while neither source has data yet */
  loading: boolean;
  /** GitHub failed and has no saved data */
  githubFailed: boolean;
  /** npm failed and has no saved data */
  npmFailed: boolean;
}

/**
 * The summary strip at the top of the page: how recent and how busy the work is, before any detail.
 *
 * @param props - Events, packages and per-source status
 */
export const SummaryStrip: React.FC<SummaryStripProps> = ({ events, packages, loading, githubFailed, npmFailed }) => {
  const summary = useMemo(
    () => summarizeActivity({ events, packages, githubFailed, npmFailed }),
    [events, packages, githubFailed, npmFailed]
  );
  const since = summary.windowSince
    ? `since ${new Date(summary.windowSince).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`
    : undefined;
  const tiles: Array<{ label: string; value: string | null; caption?: string }> = [
    { label: "Last activity", value: summary.lastActivityAt ? relativeTime(summary.lastActivityAt) : null },
    { label: "Events", value: summary.eventCount === null ? null : String(summary.eventCount), caption: since },
    { label: "Repositories touched", value: summary.repoCount === null ? null : String(summary.repoCount) },
    { label: "Packages", value: summary.packageCount === null ? null : String(summary.packageCount) },
    {
      label: "Weekly downloads",
      value: summary.weeklyDownloads === null ? null : summary.weeklyDownloads.toLocaleString(),
    },
    { label: "PRs merged", value: summary.prsMerged === null ? null : String(summary.prsMerged), caption: since },
  ];
  return (
    <Grid container spacing={1.5} component="section" aria-label="Activity summary">
      {tiles.map((tile) => (
        <Grid key={tile.label} size={{ xs: 6, sm: 4, md: 2 }}>
          <SummaryTile {...tile} loading={loading} />
        </Grid>
      ))}
    </Grid>
  );
};
