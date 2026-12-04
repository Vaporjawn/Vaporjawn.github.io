import React from "react";
import { Box, Link, Tooltip, Typography } from "@mui/material";
import { Star } from "@mui/icons-material";
import { formatRelativeTime } from "../../../utils/formatRelativeTime";
import { FALLBACK_GITHUB_DESCRIPTION } from "../constants/fallbackDescription";
import { getFreshness } from "../functions/getFreshness";
import { getLanguageColor } from "../functions/getLanguageColor";
import { useProjectLinks } from "../hooks/useProjectLinks";
import type { UnifiedProject } from "../types/UnifiedProject";
import HighlightedText from "./HighlightedText";
import ProjectLinkActions from "./ProjectLinkActions";

interface ProjectCompactRowProps {
  project: UnifiedProject;
  highlightTerms: string[];
  onOpenDetails: () => void;
}

/**
 * One 56px single-line row of the compact view: language dot, title link, one-line description
 * (hidden on narrow screens), stars, last update and icon links.
 */
const ProjectCompactRow: React.FC<ProjectCompactRowProps> = ({
  project,
  highlightTerms,
  onOpenDetails,
}) => {
  const { ref, primaryUrl, siteUrl, siteLabel } = useProjectLinks(project);
  const updated = formatRelativeTime(project.lastActivityAt);
  const freshness = getFreshness(project.lastActivityAt);
  const hasRealDescription =
    project.description.length > 0 &&
    project.description !== FALLBACK_GITHUB_DESCRIPTION;

  return (
    <Box
      ref={ref}
      component="li"
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "12px minmax(0, 1fr) auto",
          md: "12px minmax(140px, 220px) minmax(0, 1fr) 56px 110px 220px",
        },
        alignItems: "center",
        columnGap: 1.5,
        height: 56,
        px: 1.5,
        borderBottom: "1px solid",
        borderColor: "divider",
        "&:last-of-type": { borderBottom: 0 },
        "&:hover": { backgroundColor: "action.hover" },
      }}
    >
      <Box
        component="span"
        aria-hidden="true"
        sx={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor:
            getLanguageColor(project.language) ?? "text.disabled",
        }}
      />
      <Typography
        variant="subtitle2"
        component="h3"
        noWrap
        sx={{ fontWeight: 600 }}
      >
        {primaryUrl ? (
          <Link
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            color="inherit"
            underline="hover"
          >
            <HighlightedText text={project.title} terms={highlightTerms} />
          </Link>
        ) : (
          project.title
        )}
      </Typography>
      <Typography
        variant="body2"
        noWrap
        sx={{ display: { xs: "none", md: "block" }, color: "text.secondary" }}
      >
        {hasRealDescription ? (
          <HighlightedText text={project.description} terms={highlightTerms} />
        ) : (
          (project.language ?? "")
        )}
      </Typography>
      <Box
        component="span"
        sx={{
          display: { xs: "none", md: "inline-flex" },
          alignItems: "center",
          gap: 0.25,
          fontSize: "0.8rem",
          color: "text.secondary",
        }}
      >
        {project.stars ? (
          <>
            <Star sx={{ fontSize: "1rem", color: "warning.main" }} />
            {project.stars}
          </>
        ) : null}
      </Box>
      <Tooltip
        title={freshness?.label ?? ""}
        arrow
        disableHoverListener={!freshness}
      >
        <Typography
          variant="caption"
          noWrap
          sx={{ display: { xs: "none", md: "block" }, color: "text.secondary" }}
        >
          {updated ?? ""}
        </Typography>
      </Tooltip>
      <Box sx={{ minWidth: 0 }}>
        <ProjectLinkActions
          project={project}
          siteUrl={siteUrl}
          siteLabel={siteLabel}
          onOpenDetails={onOpenDetails}
        />
      </Box>
    </Box>
  );
};

export default ProjectCompactRow;
