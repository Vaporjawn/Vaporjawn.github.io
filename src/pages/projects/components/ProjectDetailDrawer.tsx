import React from "react";
import {
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  ArrowBack,
  ArrowForward,
  Close,
  Code,
  GitHub,
  Launch,
} from "@mui/icons-material";
import { formatRelativeTime } from "../../../utils/formatRelativeTime";
import { FALLBACK_GITHUB_DESCRIPTION } from "../constants/fallbackDescription";
import { formatMonth } from "../functions/formatMonth";
import { getChipLabels } from "../functions/getChipLabels";
import { getDescriptionFallback } from "../functions/getDescriptionFallback";
import { shortNumber } from "../functions/shortNumber";
import type { UnifiedProject } from "../types/UnifiedProject";
import ProjectMetaLine from "./ProjectMetaLine";
import ProjectPreviewImage from "./ProjectPreviewImage";

interface ProjectDetailDrawerProps {
  /** The open project, or undefined when the drawer is closed. */
  project?: UnifiedProject;
  /** Neighbours in the current filtered list, when there are any. */
  previous?: UnifiedProject;
  next?: UnifiedProject;
  onClose: () => void;
  onSelect: (project: UnifiedProject) => void;
}

/**
 * Right-hand drawer with everything known about one project: preview, write-up, technologies and
 * topics, labelled link buttons, stats, dates and Previous/Next arrows through the filtered list.
 * MUI's modal traps focus, closes on Escape and returns focus to the element that opened it.
 */
const ProjectDetailDrawer: React.FC<ProjectDetailDrawerProps> = ({
  project,
  previous,
  next,
  onClose,
  onSelect,
}) => {
  const open = Boolean(project);
  const site = project?.liveUrl || project?.homepage;
  const hasRealDescription =
    !!project &&
    project.description.length > 0 &&
    project.description !== FALLBACK_GITHUB_DESCRIPTION;
  const body = project
    ? project.longDescription ||
      (hasRealDescription
        ? project.description
        : getDescriptionFallback(project))
    : "";
  const stats: [string, string][] = project
    ? (
        [
          ["Stars", project.stars ? String(project.stars) : ""],
          ["Forks", project.forks ? String(project.forks) : ""],
          [
            "npm downloads / week",
            project.downloadsPerWeek
              ? shortNumber(project.downloadsPerWeek)
              : "",
          ],
          [
            "npm version",
            project.npm?.version ? `v${project.npm.version}` : "",
          ],
          ["License", project.license ?? ""],
          ["Created", formatMonth(project.createdAt) ?? ""],
          ["Last activity", formatRelativeTime(project.lastActivityAt) ?? ""],
        ] as [string, string][]
      ).filter(([, value]) => value !== "")
    : [];

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: { width: { xs: "100%", sm: 440 }, maxWidth: "100%" },
          role: "dialog",
          "aria-modal": true,
          "aria-labelledby": "project-drawer-title",
        },
      }}
    >
      {project && (
        <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 1.5,
              py: 1,
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Box>
              <Tooltip
                title={
                  previous
                    ? `Previous: ${previous.title}`
                    : "No previous project"
                }
                arrow
              >
                <span>
                  <IconButton
                    aria-label="Previous project"
                    disabled={!previous}
                    onClick={() => previous && onSelect(previous)}
                  >
                    <ArrowBack />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip
                title={next ? `Next: ${next.title}` : "No next project"}
                arrow
              >
                <span>
                  <IconButton
                    aria-label="Next project"
                    disabled={!next}
                    onClick={() => next && onSelect(next)}
                  >
                    <ArrowForward />
                  </IconButton>
                </span>
              </Tooltip>
            </Box>
            <IconButton aria-label="Close details" onClick={onClose}>
              <Close />
            </IconButton>
          </Box>

          <Box sx={{ overflowY: "auto", flex: 1 }}>
            <ProjectPreviewImage src={project.image} title={project.title} />
            <Box
              sx={{ p: 2.5, display: "flex", flexDirection: "column", gap: 2 }}
            >
              <Typography id="project-drawer-title" variant="h5" component="h2">
                {project.title}
              </Typography>
              <ProjectMetaLine project={project} />
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", whiteSpace: "pre-line" }}
              >
                {body}
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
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
                {site && (
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<Launch />}
                    href={site}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.liveUrl ? "Live demo" : "Site"}
                  </Button>
                )}
              </Box>

              {stats.length > 0 && (
                <>
                  <Divider />
                  <Box
                    component="dl"
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "max-content 1fr",
                      columnGap: 2,
                      rowGap: 0.75,
                      m: 0,
                    }}
                  >
                    {stats.map(([label, value]) => (
                      <React.Fragment key={label}>
                        <Typography
                          component="dt"
                          variant="body2"
                          sx={{ color: "text.secondary" }}
                        >
                          {label}
                        </Typography>
                        <Typography
                          component="dd"
                          variant="body2"
                          sx={{ m: 0 }}
                        >
                          {value}
                        </Typography>
                      </React.Fragment>
                    ))}
                  </Box>
                </>
              )}

              {getChipLabels(project).length > 0 && (
                <>
                  <Divider />
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {[
                      ...new Set([
                        ...getChipLabels(project),
                        ...(project.topics ?? []),
                      ]),
                    ].map((label) => (
                      <Chip
                        key={label}
                        label={label}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </>
              )}
            </Box>
          </Box>
        </Box>
      )}
    </Drawer>
  );
};

export default ProjectDetailDrawer;
