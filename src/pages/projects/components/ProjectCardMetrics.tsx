import React from "react";
import { Box, Chip, Tooltip } from "@mui/material";
import { Star } from "@mui/icons-material";
import { shortNumber } from "../functions/shortNumber";
import type { UnifiedProject } from "../types/UnifiedProject";

/** Tooltip copy for each metric chip. Keep under 110 characters. */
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
 * Row of metric chips (stars, weekly downloads, Devpost likes and comments, npm
 * version) shown under a card's title. Renders nothing when a project has none.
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

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 1.5 }}>
      {hasStars && (
        <Tooltip title={METRIC_TOOLTIPS.stars} arrow>
          <Chip
            icon={<Star sx={{ fontSize: "0.9rem" }} />}
            label={project.stars}
            size="small"
            color="warning"
            aria-label={`${project.stars} GitHub stars`}
          />
        </Tooltip>
      )}
      {hasDownloads && (
        <Tooltip title={METRIC_TOOLTIPS.weeklyDownloads} arrow>
          <Chip
            label={`${shortNumber(project.downloadsPerWeek)}/wk`}
            size="small"
            color="primary"
            aria-label={`${(project.downloadsPerWeek as number).toLocaleString()} weekly npm downloads`}
          />
        </Tooltip>
      )}
      {hasLikes && (
        <Tooltip title={METRIC_TOOLTIPS.likes} arrow>
          <Chip
            label={`❤ ${shortNumber(project.likes)}`}
            size="small"
            variant="outlined"
            aria-label={`${project.likes} Devpost likes`}
          />
        </Tooltip>
      )}
      {hasComments && (
        <Tooltip title={METRIC_TOOLTIPS.comments} arrow>
          <Chip
            label={`\u{1F4AC} ${shortNumber(project.comments)}`}
            size="small"
            variant="outlined"
            aria-label={`${project.comments} Devpost comments`}
          />
        </Tooltip>
      )}
      {hasVersion && (
        <Tooltip title={METRIC_TOOLTIPS.version} arrow>
          <Chip
            label={`v${project.npm?.version}`}
            size="small"
            variant="outlined"
            aria-label={`npm version ${project.npm?.version}`}
          />
        </Tooltip>
      )}
    </Box>
  );
};

export default ProjectCardMetrics;
