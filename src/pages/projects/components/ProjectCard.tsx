import React from "react";
import {
  Box,
  Card,
  CardActions,
  CardContent,
  Chip,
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
import FeaturedToggle from "./FeaturedToggle";
import HighlightedText from "./HighlightedText";
import ProjectLinkActions from "./ProjectLinkActions";
import ProjectMetaLine from "./ProjectMetaLine";
import ProjectPreviewImage from "./ProjectPreviewImage";
import ProjectTagChips from "./ProjectTagChips";

interface ProjectCardProps {
  project: UnifiedProject;
  featured: boolean;
  canToggleFeatured: boolean;
  onToggleFeatured: () => void;
  /** Lowercase search terms to highlight in the title and description. */
  highlightTerms: string[];
  /** Tags currently applied as filters. */
  activeTags: string[];
  onToggleTag: (tag: string) => void;
  /** Opens the detail drawer for this project. */
  onOpenDetails: () => void;
}

/**
 * One project in the card grid. Every card has the same four zones in the same order: a preview
 * image, a header (stretched title link, Featured chip, pin), a meta line and a two-line
 * description with tag chips, then a footer row of icon actions pinned to the bottom. The whole
 * card opens the project's primary link through the title link's overlay; buttons and chips sit
 * above that overlay so they stay independently clickable.
 */
const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured,
  canToggleFeatured,
  onToggleFeatured,
  highlightTerms,
  activeTags,
  onToggleTag,
  onOpenDetails,
}) => {
  const { ref, primaryUrl, siteUrl, siteLabel } = useProjectLinks(project);
  const hasRealDescription =
    project.description.length > 0 &&
    project.description !== FALLBACK_GITHUB_DESCRIPTION;
  const chipLabels = getChipLabels(project, highlightTerms);
  const accent = getLanguageColor(project.language);

  return (
    <Card
      ref={ref}
      variant="outlined"
      component="article"
      data-featured={featured}
      sx={PROJECT_CARD_SX}
      style={
        {
          "--project-accent": accent,
          opacity: project.archived ? 0.8 : undefined,
        } as React.CSSProperties
      }
    >
      <ProjectPreviewImage src={project.image} title={project.title} />
      <CardContent
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 1 }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 1,
          }}
        >
          <Typography
            variant="h6"
            component="h3"
            sx={{ minWidth: 0, overflowWrap: "anywhere", lineHeight: 1.3 }}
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
                <HighlightedText text={project.title} terms={highlightTerms} />
              </Link>
            ) : (
              <HighlightedText text={project.title} terms={highlightTerms} />
            )}
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              position: "relative",
              zIndex: 1,
            }}
          >
            {featured && (
              <Chip
                label="Featured"
                size="small"
                variant="outlined"
                sx={{
                  color: (theme) => theme.palette.vaporwave.pinkText,
                  borderColor: (theme) => theme.palette.vaporwave.pinkText,
                }}
              />
            )}
            <FeaturedToggle
              projectTitle={project.title}
              featured={featured}
              canToggle={canToggleFeatured}
              onToggle={onToggleFeatured}
            />
          </Box>
        </Box>

        <ProjectMetaLine project={project} />

        {(hasRealDescription || getDescriptionFallback(project) !== "") && (
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              fontStyle: hasRealDescription ? "normal" : "italic",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              minHeight: "2.86em",
            }}
          >
            {hasRealDescription ? (
              <HighlightedText
                text={project.description}
                terms={highlightTerms}
              />
            ) : (
              getDescriptionFallback(project)
            )}
          </Typography>
        )}

        <Box sx={{ mt: "auto", pt: 0.5 }}>
          <ProjectTagChips
            labels={chipLabels}
            activeTags={activeTags}
            onToggleTag={onToggleTag}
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

export default ProjectCard;
