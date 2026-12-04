import React from "react";
import {
  Box,
  Card,
  CardActions,
  CardContent,
  Link,
  Typography,
} from "@mui/material";
import { FALLBACK_GITHUB_DESCRIPTION } from "../constants/fallbackDescription";
import { PROJECT_CARD_SX } from "../constants/projectCardSx";
import { getChipLabels } from "../functions/getChipLabels";
import { getDescriptionFallback } from "../functions/getDescriptionFallback";
import { getLanguageColor } from "../functions/getLanguageColor";
import { useProjectLinks } from "../hooks/useProjectLinks";
import type { UnifiedProject } from "../types/UnifiedProject";
import ProjectLinkActions from "./ProjectLinkActions";
import ProjectMetaLine from "./ProjectMetaLine";
import ProjectPreviewImage from "./ProjectPreviewImage";
import ProjectTagChips from "./ProjectTagChips";

interface FeaturedProjectCardProps {
  project: UnifiedProject;
  activeTags: string[];
  onToggleTag: (tag: string) => void;
  onOpenDetails: () => void;
}

/**
 * Larger card for the spotlight row: preview image, the long portfolio write-up when there is
 * one (else the description) over four lines, up to eight tags and every link. Uses the featured
 * gradient border from the shared card surface.
 */
const FeaturedProjectCard: React.FC<FeaturedProjectCardProps> = ({
  project,
  activeTags,
  onToggleTag,
  onOpenDetails,
}) => {
  const { ref, primaryUrl, siteUrl, siteLabel } = useProjectLinks(project);
  const body =
    project.longDescription ||
    (project.description !== FALLBACK_GITHUB_DESCRIPTION
      ? project.description
      : "") ||
    getDescriptionFallback(project);

  return (
    <Card
      ref={ref}
      variant="outlined"
      component="article"
      data-featured="true"
      sx={PROJECT_CARD_SX}
      style={
        {
          "--project-accent": getLanguageColor(project.language),
        } as React.CSSProperties
      }
    >
      <ProjectPreviewImage src={project.image} title={project.title} />
      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          gap: 1.25,
        }}
      >
        <Typography
          variant="h5"
          component="h3"
          sx={{ overflowWrap: "anywhere" }}
        >
          {primaryUrl ? (
            <Link
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              color="inherit"
              underline="hover"
              sx={{
                "&::after": { content: "''", position: "absolute", inset: 0 },
                "&:focus-visible": { outline: "none" },
                "&:focus-visible::after": {
                  outline: "2px solid currentColor",
                  outlineOffset: -2,
                },
              }}
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </Typography>
        <ProjectMetaLine project={project} />
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            display: "-webkit-box",
            WebkitLineClamp: 4,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {body}
        </Typography>
        <Box sx={{ mt: "auto", pt: 0.5 }}>
          <ProjectTagChips
            labels={getChipLabels(project)}
            activeTags={activeTags}
            onToggleTag={onToggleTag}
            max={8}
          />
        </Box>
      </CardContent>
      <CardActions sx={{ px: 1.5, pb: 1.5, pt: 0 }}>
        <ProjectLinkActions
          project={project}
          siteUrl={siteUrl}
          siteLabel={siteLabel}
          onOpenDetails={onOpenDetails}
        />
      </CardActions>
    </Card>
  );
};

export default FeaturedProjectCard;
