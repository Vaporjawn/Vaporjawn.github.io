import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Link,
  Typography,
} from "@mui/material";
import { Code, GitHub, Launch } from "@mui/icons-material";
import { useUrlReachable } from "../../../hooks/useUrlReachable";
import { formatRelativeTime } from "../../../utils/formatRelativeTime";
import { FALLBACK_GITHUB_DESCRIPTION } from "../constants/fallbackDescription";
import { STATUS_CHIP_SX } from "../constants/statusChipSx";
import { getPrimaryUrl } from "../functions/getPrimaryUrl";
import { getStatusColor } from "../functions/getStatusColor";
import { getStatusLabel } from "../functions/getStatusLabel";
import type { UnifiedProject } from "../types/UnifiedProject";
import FeaturedToggle from "./FeaturedToggle";
import ProjectCardMetrics from "./ProjectCardMetrics";
import ReachableSiteLink from "./ReachableSiteLink";

/** Most tech chips shown before collapsing the rest into "+N". */
const MAX_TECH_CHIPS = 3;

interface ProjectCardProps {
  project: UnifiedProject;
  /** Position in the list; drives a capped entrance stagger. */
  index: number;
  featured: boolean;
  canToggleFeatured: boolean;
  onToggleFeatured: () => void;
}

/**
 * One project in the card grid: linked title and pin toggle, metric chips, last
 * activity, description, technology (or language and topic) chips, status and
 * platform links.
 */
const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  featured,
  canToggleFeatured,
  onToggleFeatured,
}) => {
  const reduceMotion = useReducedMotion();
  const siteReachable = useUrlReachable(project.liveUrl || project.homepage);
  const primaryUrl = getPrimaryUrl(project, siteReachable);
  const updated = formatRelativeTime(project.lastActivityAt);
  const hasRealDescription =
    project.description.length > 0 &&
    project.description !== FALLBACK_GITHUB_DESCRIPTION;

  const chipLabels = project.technologies?.length
    ? project.technologies
    : [project.language, ...(project.topics ?? [])].filter(
        (label): label is string => Boolean(label)
      );

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : Math.min(index, 8) * 0.04,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -4, transition: { duration: 0.2, ease: "easeOut" } }
      }
      style={{ height: "100%" }}
    >
      <Card
        elevation={2}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          transition: "box-shadow 0.3s ease",
          "&:hover": { boxShadow: 6 },
        }}
      >
        <CardContent sx={{ flexGrow: 1 }}>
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
              sx={{ minWidth: 0, overflowWrap: "anywhere" }}
            >
              {primaryUrl ? (
                <Link
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="inherit"
                  underline="hover"
                  sx={{
                    "&:focus-visible": {
                      outline: "2px solid currentColor",
                      outlineOffset: 2,
                      borderRadius: 0.5,
                    },
                  }}
                >
                  {project.title}
                </Link>
              ) : (
                project.title
              )}
            </Typography>
            <FeaturedToggle
              projectTitle={project.title}
              featured={featured}
              canToggle={canToggleFeatured}
              onToggle={onToggleFeatured}
            />
          </Box>
          {updated && (
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", display: "block", mb: 1 }}
            >
              Updated {updated}
            </Typography>
          )}
          <ProjectCardMetrics project={project} />

          <Typography
            variant="body2"
            sx={{
              mb: 2,
              color: "text.secondary",
              fontStyle: hasRealDescription ? "normal" : "italic",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {hasRealDescription ? project.description : "No description yet"}
          </Typography>

          {chipLabels.length > 0 && (
            <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap", mb: 2 }}>
              {chipLabels.slice(0, MAX_TECH_CHIPS).map((label) => (
                <Chip
                  key={label}
                  label={label}
                  variant="outlined"
                  size="small"
                  sx={{ fontSize: "0.7rem" }}
                />
              ))}
              {chipLabels.length > MAX_TECH_CHIPS && (
                <Chip
                  label={`+${chipLabels.length - MAX_TECH_CHIPS}`}
                  variant="outlined"
                  size="small"
                  sx={{ fontSize: "0.7rem" }}
                />
              )}
            </Box>
          )}

          {project.status && (
            <Chip
              label={getStatusLabel(project.status)}
              color={getStatusColor(project.status)}
              size="small"
              sx={STATUS_CHIP_SX}
            />
          )}
        </CardContent>

        <CardActions
          sx={{
            p: 2,
            pt: 0,
            flexWrap: "wrap",
            "& .MuiButton-root:focus-visible": {
              outline: "2px solid currentColor",
              outlineOffset: 2,
            },
          }}
        >
          {project.github?.url && (
            <Button
              size="small"
              variant="outlined"
              startIcon={<GitHub />}
              href={project.github.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Button>
          )}
          {project.npm?.url && (
            <Button
              size="small"
              variant="outlined"
              startIcon={<Code />}
              href={project.npm.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              npm
            </Button>
          )}
          {project.devpost?.url && (
            <Button
              size="small"
              variant="outlined"
              startIcon={<Launch />}
              href={project.devpost.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Devpost
            </Button>
          )}
          {project.liveUrl && (
            <ReachableSiteLink url={project.liveUrl}>
              {(url) => (
                <Button
                  size="small"
                  variant="text"
                  startIcon={<Launch />}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Demo
                </Button>
              )}
            </ReachableSiteLink>
          )}
          {!project.liveUrl && project.homepage && (
            <ReachableSiteLink url={project.homepage}>
              {(url) => (
                <Button
                  size="small"
                  variant="text"
                  startIcon={<Launch />}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Site
                </Button>
              )}
            </ReachableSiteLink>
          )}
        </CardActions>
      </Card>
    </motion.div>
  );
};

export default ProjectCard;
