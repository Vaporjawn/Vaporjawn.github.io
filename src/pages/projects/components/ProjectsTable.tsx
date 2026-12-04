import React from "react";
import {
  Box,
  Chip,
  IconButton,
  Link,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { GitHub, Launch, Star } from "@mui/icons-material";
import { formatRelativeTime } from "../../../utils/formatRelativeTime";
import { FALLBACK_GITHUB_DESCRIPTION } from "../constants/fallbackDescription";
import { STATUS_CHIP_SX } from "../constants/statusChipSx";
import { getStatusColor } from "../functions/getStatusColor";
import { getStatusLabel } from "../functions/getStatusLabel";
import { shortNumber } from "../functions/shortNumber";
import type { ProjectSortKey, ProjectSortOrder } from "../types/ProjectFilters";
import type { UnifiedProject } from "../types/UnifiedProject";
import FeaturedToggle from "./FeaturedToggle";
import ReachableSiteLink from "./ReachableSiteLink";
import SortableHeaderCell from "./SortableHeaderCell";

interface ProjectsTableProps {
  projects: UnifiedProject[];
  sortBy: ProjectSortKey;
  sortOrder: ProjectSortOrder;
  /** Clicking a header sorts by it; clicking the active descending one flips to ascending. */
  onHeaderSort: (key: ProjectSortKey) => void;
  isFeatured: (project: UnifiedProject) => boolean;
  canToggleFeatured: boolean;
  onToggleFeatured: (project: UnifiedProject) => void;
}

/**
 * Sortable table of projects: pin and name, description, status, last updated,
 * stars, weekly downloads with npm version, technologies and links. Horizontal
 * scroll on narrow screens keeps the first column pinned.
 */
const ProjectsTable: React.FC<ProjectsTableProps> = ({
  projects,
  sortBy,
  sortOrder,
  onHeaderSort,
  isFeatured,
  canToggleFeatured,
  onToggleFeatured,
}) => (
  <TableContainer
    component={Paper}
    sx={{ mt: 2, width: "100%", overflowX: "auto" }}
  >
    <Table
      stickyHeader
      sx={{
        minWidth: 960,
        "& .MuiTableHead-root .MuiTableCell-root": {
          backgroundColor: (theme) => theme.palette.background.paper,
          backgroundImage: (theme) => {
            const tint = alpha(
              theme.palette.vaporwave.purple,
              theme.palette.mode === "dark" ? 0.22 : 0.1
            );
            return `linear-gradient(${tint}, ${tint})`;
          },
          color: "text.primary",
          fontWeight: 700,
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          py: 1.5,
          borderBottom: (theme) =>
            `2px solid ${theme.palette.vaporwave.purple}`,
        },
        "& .MuiTableCell-root:first-of-type": {
          position: "sticky",
          left: 0,
          zIndex: 2,
          backgroundColor: (theme) => theme.palette.background.paper,
        },
        "& .MuiTableHead-root .MuiTableCell-root:first-of-type": { zIndex: 4 },
      }}
    >
      <TableHead>
        <TableRow>
          <SortableHeaderCell
            label="Project"
            sortKey="name"
            activeKey={sortBy}
            order={sortOrder}
            onSort={onHeaderSort}
            accent="green"
            minWidth={200}
            width="18%"
          />
          <TableCell sx={{ minWidth: 240, width: "28%" }}>
            Description
          </TableCell>
          <TableCell sx={{ minWidth: 110 }}>Status</TableCell>
          <SortableHeaderCell
            label="Updated"
            sortKey="activity"
            activeKey={sortBy}
            order={sortOrder}
            onSort={onHeaderSort}
            accent="purple"
            minWidth={110}
          />
          <SortableHeaderCell
            label="Stars"
            sortKey="stars"
            activeKey={sortBy}
            order={sortOrder}
            onSort={onHeaderSort}
            accent="pink"
            align="center"
            minWidth={90}
          />
          <SortableHeaderCell
            label="Downloads/Week"
            sortKey="downloads"
            activeKey={sortBy}
            order={sortOrder}
            onSort={onHeaderSort}
            accent="blueGreen"
            align="center"
            minWidth={150}
          />
          <TableCell align="center" sx={{ minWidth: 150 }}>
            Technologies
          </TableCell>
          <TableCell align="center" sx={{ minWidth: 100 }}>
            Links
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {projects.map((project) => {
          const updated = formatRelativeTime(project.lastActivityAt);
          const hasRealDescription =
            project.description.length > 0 &&
            project.description !== FALLBACK_GITHUB_DESCRIPTION;
          const chipLabels = project.technologies?.length
            ? project.technologies
            : [project.language, ...(project.topics ?? [])].filter(
                (label): label is string => Boolean(label)
              );
          const siteUrl = project.liveUrl || project.homepage;
          return (
            <TableRow key={project.id} hover>
              <TableCell>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <FeaturedToggle
                    projectTitle={project.title}
                    featured={isFeatured(project)}
                    canToggle={canToggleFeatured}
                    onToggle={() => onToggleFeatured(project)}
                  />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {project.title}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell sx={{ maxWidth: 400 }}>
                <Typography
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    fontStyle: hasRealDescription ? "normal" : "italic",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    lineHeight: 1.4,
                  }}
                >
                  {hasRealDescription
                    ? project.description
                    : "No description yet"}
                </Typography>
              </TableCell>
              <TableCell>
                {project.status ? (
                  <Chip
                    label={getStatusLabel(project.status)}
                    color={getStatusColor(project.status)}
                    size="small"
                    sx={STATUS_CHIP_SX}
                  />
                ) : (
                  <Typography variant="body2" sx={{ color: "text.disabled" }}>
                    -
                  </Typography>
                )}
              </TableCell>
              <TableCell>
                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", whiteSpace: "nowrap" }}
                >
                  {updated ?? "-"}
                </Typography>
              </TableCell>
              <TableCell align="center">
                {project.stars ? (
                  <Chip
                    icon={<Star sx={{ fontSize: "0.8rem" }} />}
                    label={project.stars}
                    size="small"
                    color="warning"
                  />
                ) : (
                  <Typography variant="body2" sx={{ color: "text.disabled" }}>
                    -
                  </Typography>
                )}
              </TableCell>
              <TableCell align="center">
                {project.downloadsPerWeek || project.npm?.version ? (
                  <Box
                    sx={{
                      display: "flex",
                      gap: 0.5,
                      justifyContent: "center",
                      flexWrap: "wrap",
                    }}
                  >
                    {project.downloadsPerWeek ? (
                      <Chip
                        label={`${shortNumber(project.downloadsPerWeek)}/wk`}
                        size="small"
                        color="primary"
                      />
                    ) : null}
                    {project.npm?.version ? (
                      <Chip
                        label={`v${project.npm.version}`}
                        size="small"
                        variant="outlined"
                      />
                    ) : null}
                  </Box>
                ) : (
                  <Typography variant="body2" sx={{ color: "text.disabled" }}>
                    -
                  </Typography>
                )}
              </TableCell>
              <TableCell align="center">
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 0.5,
                    justifyContent: "center",
                  }}
                >
                  {chipLabels.slice(0, 3).map((label) => (
                    <Chip
                      key={label}
                      label={label}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                  {chipLabels.length > 3 && (
                    <Chip
                      label={`+${chipLabels.length - 3}`}
                      size="small"
                      variant="outlined"
                    />
                  )}
                </Box>
              </TableCell>
              <TableCell align="center">
                <Box
                  sx={{ display: "flex", gap: 0.5, justifyContent: "center" }}
                >
                  {project.github?.url && (
                    <IconButton
                      component={Link}
                      href={project.github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GitHub fontSize="small" />
                    </IconButton>
                  )}
                  {siteUrl && (
                    <ReachableSiteLink url={siteUrl}>
                      {(url) => (
                        <IconButton
                          component={Link}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="small"
                          aria-label={`Visit ${project.title} live site`}
                        >
                          <Launch fontSize="small" />
                        </IconButton>
                      )}
                    </ReachableSiteLink>
                  )}
                </Box>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  </TableContainer>
);

export default ProjectsTable;
