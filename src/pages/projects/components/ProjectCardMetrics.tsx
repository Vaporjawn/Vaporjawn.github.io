import React from "react";
import { Box, Tooltip } from "@mui/material";
import { Star } from "@mui/icons-material";
import { shortNumber } from "../functions/shortNumber";
import type { UnifiedProject } from "../types/UnifiedProject";

/** Tooltip copy for each metric. Keep under 110 characters. */
const METRIC_TOOLTIPS = {
  stars: "GitHub stars (latest fetched count)",
  weeklyDownloads: "Approx. npm downloads in the last 7 days (npm registry)",
  likes: "Devpost project likes (snapshot when last fetched)",
  comments: "Devpost project comments (snapshot when last fetched)",
  version: "Published npm package version",
} as const;

interface ProjectCardMetricsProps {
  project: UnifiedProject;
}

/**
 * Inline metrics (stars, weekly downloads, Devpost likes and comments, npm version) for a card's
 * meta line. Each is a small icon-and-number item with a tooltip and an aria-label. Renders
 * nothing when a project has none.
 */
const ProjectCardMetrics: React.FC<ProjectCardMetricsProps> = ({ project }) => {
  const hasStars = typeof project.stars === "number" && project.stars > 0;
  const hasDownloads =
    typeof project.downloadsPerWeek === "number" &&
    project.downloadsPerWeek > 0;
  const hasLikes = typeof project.likes === "number";
  const hasComments = typeof project.comments === "number";
  const hasVersion = Boolean(project.npm?.version);

  if (!hasStars && !hasDownloads && !hasLikes && !hasComments && !hasVersion)
    return null;

  /** One metric: tooltip, accessible name and visible text. */
  const renderMetric = (
    tooltip: string,
    ariaLabel: string,
    content: React.ReactNode
  ) => (
    <Tooltip title={tooltip} arrow>
      <Box
        component="span"
        role="img"
        aria-label={ariaLabel}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.25,
          fontSize: "0.8rem",
          whiteSpace: "nowrap",
          color: "text.secondary",
        }}
      >
        {content}
      </Box>
    </Tooltip>
  );

  return (
    <>
      {hasStars &&
        renderMetric(
          METRIC_TOOLTIPS.stars,
          `${project.stars} GitHub stars`,
          <>
            <Star sx={{ fontSize: "1rem", color: "warning.main" }} />
            {project.stars}
          </>
        )}
      {hasDownloads &&
        renderMetric(
          METRIC_TOOLTIPS.weeklyDownloads,
          `${(project.downloadsPerWeek as number).toLocaleString()} weekly npm downloads`,
          `${shortNumber(project.downloadsPerWeek)}/wk`
        )}
      {hasLikes &&
        renderMetric(
          METRIC_TOOLTIPS.likes,
          `${project.likes} Devpost likes`,
          `❤ ${shortNumber(project.likes)}`
        )}
      {hasComments &&
        renderMetric(
          METRIC_TOOLTIPS.comments,
          `${project.comments} Devpost comments`,
          `\u{1F4AC} ${shortNumber(project.comments)}`
        )}
      {hasVersion &&
        renderMetric(
          METRIC_TOOLTIPS.version,
          `npm version ${project.npm?.version}`,
          `v${project.npm?.version}`
        )}
    </>
  );
};

export default ProjectCardMetrics;
