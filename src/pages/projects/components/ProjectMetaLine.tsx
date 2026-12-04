import React from "react";
import { Box, Chip, Tooltip } from "@mui/material";
import { formatRelativeTime } from "../../../utils/formatRelativeTime";
import { STATUS_CHIP_SX } from "../constants/statusChipSx";
import { getFreshness } from "../functions/getFreshness";
import { getLanguageColor } from "../functions/getLanguageColor";
import { getStatusColor } from "../functions/getStatusColor";
import { getStatusLabel } from "../functions/getStatusLabel";
import type { UnifiedProject } from "../types/UnifiedProject";
import ProjectCardMetrics from "./ProjectCardMetrics";

interface ProjectMetaLineProps {
  project: UnifiedProject;
}

/** Colour of the freshness dot, from semantic theme colours. */
const FRESHNESS_COLOR = {
  active: "success.main",
  maintained: "warning.main",
  dormant: "text.disabled",
} as const;

/**
 * The one meta line under a card's title: language dot and name, metrics, freshness dot with
 * the relative "Updated" time, then status and Archived chips. Items wrap onto a second line on
 * narrow cards rather than overflowing.
 */
const ProjectMetaLine: React.FC<ProjectMetaLineProps> = ({ project }) => {
  const updated = formatRelativeTime(project.lastActivityAt);
  const freshness = getFreshness(project.lastActivityAt);
  const languageColor = getLanguageColor(project.language);

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        columnGap: 1.25,
        rowGap: 0.5,
        color: "text.secondary",
        fontSize: "0.8rem",
      }}
    >
      {project.language && (
        <Box
          component="span"
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: languageColor ?? "text.disabled",
              border: "1px solid",
              borderColor: "divider",
            }}
          />
          {project.language}
        </Box>
      )}
      <ProjectCardMetrics project={project} />
      {updated && (
        <Tooltip
          title={freshness?.label ?? ""}
          arrow
          disableHoverListener={!freshness}
        >
          <Box
            component="span"
            sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
          >
            {freshness && (
              <Box
                component="span"
                role="img"
                aria-label={freshness.label}
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: FRESHNESS_COLOR[freshness.level],
                }}
              />
            )}
            Updated {updated}
          </Box>
        </Tooltip>
      )}
      {project.status && (
        <Chip
          label={getStatusLabel(project.status)}
          color={getStatusColor(project.status)}
          size="small"
          sx={STATUS_CHIP_SX}
        />
      )}
      {project.archived && (
        <Chip label="Archived" size="small" variant="outlined" />
      )}
    </Box>
  );
};

export default ProjectMetaLine;
