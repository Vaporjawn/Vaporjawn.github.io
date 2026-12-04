import React from "react";
import {
  Box,
  Button,
  Chip,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import {
  ArrowDownward,
  ArrowUpward,
  Code,
  Launch,
  PushPin,
  Search,
  ViewList,
  ViewModule,
} from "@mui/icons-material";
import type { ProjectsViewState } from "../hooks/useProjectsViewState";
import type { ProjectSortKey } from "../types/ProjectFilters";
import { getStatusLabel } from "../functions/getStatusLabel";

interface ProjectsToolbarProps {
  view: ProjectsViewState;
  statuses: string[];
  categories: string[];
  /** Matching project counts per option, computed with every other filter applied. */
  statusCounts: Record<string, number>;
  categoryCounts: Record<string, number>;
  npmCount: number;
  featuredCount: number;
  devpostCount: number;
  resultCount: number;
  totalCount: number;
  /** True while live data refreshes behind cached or portfolio data. */
  refreshing: boolean;
  /** e.g. "5 minutes ago", when the GitHub data was last refreshed. */
  refreshedLabel?: string;
}

/**
 * Search, sort, view and filter controls, plus the results line with removable
 * active-filter chips, a Clear all button and a polite live count for screen readers.
 */
const ProjectsToolbar: React.FC<ProjectsToolbarProps> = ({
  view,
  statuses,
  categories,
  statusCounts,
  categoryCounts,
  npmCount,
  featuredCount,
  devpostCount,
  resultCount,
  totalCount,
  refreshing,
  refreshedLabel,
}) => {
  const { filters } = view;
  const hasActiveFilters =
    filters.searchQuery.trim() !== "" ||
    filters.statusFilter !== "all" ||
    filters.categoryFilter !== "all" ||
    filters.showOnlyNpm ||
    filters.showOnlyFeatured ||
    filters.showOnlyDevpost;

  // 40px tall on touch-sized screens, compact on larger ones.
  const toggleChipSx = {
    height: { xs: 40, sm: 32 },
    "&:focus-visible": { outline: "2px solid currentColor", outlineOffset: 2 },
  } as const;
  // Unselected toggle text is #717171 on #f5f5f5 (4.47:1) by default, just under 4.5:1.
  const toggleGroupSx = {
    "& .MuiToggleButton-root": { minHeight: 40, color: "text.secondary" },
    "& .MuiToggleButton-root.Mui-selected": { color: "text.primary" },
  } as const;

  return (
    <Box sx={{ mb: 3 }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          alignItems: "center",
          mb: 1.5,
        }}
      >
        <TextField
          size="small"
          label="Search projects"
          value={view.searchInput}
          onChange={(event) => view.setSearchInput(event.target.value)}
          placeholder="Name, description, language, tech..."
          sx={{ flex: "1 1 280px", minWidth: 0 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            },
          }}
        />
        <FormControl size="small" sx={{ minWidth: 170 }}>
          <InputLabel id="projects-sort-label">Sort by</InputLabel>
          <Select
            labelId="projects-sort-label"
            id="projects-sort"
            value={filters.sortBy}
            label="Sort by"
            onChange={(event) =>
              view.setSortBy(event.target.value as ProjectSortKey)
            }
          >
            <MenuItem value="activity">Last Activity</MenuItem>
            <MenuItem value="name">Name</MenuItem>
            <MenuItem value="stars">GitHub Stars</MenuItem>
            <MenuItem value="downloads">NPM Downloads</MenuItem>
            <MenuItem value="featured">Featured First</MenuItem>
          </Select>
        </FormControl>
        <ToggleButtonGroup
          value={filters.sortOrder}
          exclusive
          size="small"
          aria-label="Sort direction"
          sx={toggleGroupSx}
          onChange={(_, order) => {
            if (order !== null) view.setSortOrder(order);
          }}
        >
          <ToggleButton value="desc" aria-label="Descending">
            <ArrowDownward fontSize="small" />
            Desc
          </ToggleButton>
          <ToggleButton value="asc" aria-label="Ascending">
            <ArrowUpward fontSize="small" />
            Asc
          </ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup
          value={view.viewMode}
          exclusive
          size="small"
          aria-label="View mode"
          sx={toggleGroupSx}
          onChange={(_, mode) => {
            if (mode !== null) view.setViewMode(mode);
          }}
        >
          <ToggleButton value="cards" aria-label="Card view">
            <ViewModule fontSize="small" />
            Cards
          </ToggleButton>
          <ToggleButton value="table" aria-label="Table view">
            <ViewList fontSize="small" />
            Table
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Box
        sx={{ display: "flex", flexWrap: "wrap", gap: 1, alignItems: "center" }}
      >
        <Chip
          clickable
          icon={<Code />}
          label={`npm packages (${npmCount})`}
          color={filters.showOnlyNpm ? "primary" : "default"}
          variant={filters.showOnlyNpm ? "filled" : "outlined"}
          aria-pressed={filters.showOnlyNpm}
          onClick={() => view.setShowOnlyNpm(!filters.showOnlyNpm)}
          sx={toggleChipSx}
        />
        <Chip
          clickable
          icon={<PushPin />}
          label={`Featured (${featuredCount})`}
          color={filters.showOnlyFeatured ? "primary" : "default"}
          variant={filters.showOnlyFeatured ? "filled" : "outlined"}
          aria-pressed={filters.showOnlyFeatured}
          onClick={() => view.setShowOnlyFeatured(!filters.showOnlyFeatured)}
          sx={toggleChipSx}
        />
        <Chip
          clickable
          icon={<Launch />}
          label={`Devpost (${devpostCount})`}
          color={filters.showOnlyDevpost ? "primary" : "default"}
          variant={filters.showOnlyDevpost ? "filled" : "outlined"}
          aria-pressed={filters.showOnlyDevpost}
          onClick={() => view.setShowOnlyDevpost(!filters.showOnlyDevpost)}
          sx={toggleChipSx}
        />
        <FormControl size="small" sx={{ minWidth: 150, ml: { sm: "auto" } }}>
          <InputLabel id="projects-status-label">Status</InputLabel>
          <Select
            labelId="projects-status-label"
            id="projects-status"
            value={filters.statusFilter}
            label="Status"
            onChange={(event) => view.setStatusFilter(event.target.value)}
          >
            <MenuItem value="all">All</MenuItem>
            {statuses.map((status) => (
              <MenuItem
                key={status}
                value={status}
                disabled={
                  (statusCounts[status] ?? 0) === 0 &&
                  filters.statusFilter !== status
                }
              >
                {getStatusLabel(status)} ({statusCounts[status] ?? 0})
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel id="projects-category-label">Category</InputLabel>
          <Select
            labelId="projects-category-label"
            id="projects-category"
            value={filters.categoryFilter}
            label="Category"
            onChange={(event) => view.setCategoryFilter(event.target.value)}
          >
            <MenuItem value="all">All</MenuItem>
            {categories.map((category) => (
              <MenuItem
                key={category}
                value={category}
                disabled={
                  (categoryCounts[category] ?? 0) === 0 &&
                  filters.categoryFilter !== category
                }
              >
                {category.charAt(0).toUpperCase() + category.slice(1)} (
                {categoryCounts[category] ?? 0})
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          alignItems: "center",
          mt: 1.5,
          minHeight: 32,
        }}
      >
        <Typography
          variant="body2"
          aria-live="polite"
          sx={{ color: "text.secondary" }}
        >
          Showing {resultCount} of {totalCount} projects
        </Typography>
        {filters.searchQuery.trim() !== "" && (
          <Chip
            size="small"
            label={`Search: ${filters.searchQuery}`}
            onDelete={() => {
              view.setSearchInput("");
            }}
          />
        )}
        {filters.statusFilter !== "all" && (
          <Chip
            size="small"
            label={`Status: ${getStatusLabel(filters.statusFilter)}`}
            onDelete={() => view.setStatusFilter("all")}
          />
        )}
        {filters.categoryFilter !== "all" && (
          <Chip
            size="small"
            label={`Category: ${filters.categoryFilter}`}
            onDelete={() => view.setCategoryFilter("all")}
          />
        )}
        {hasActiveFilters && (
          <Button size="small" onClick={view.clearAllFilters}>
            Clear all
          </Button>
        )}
        <Typography
          variant="caption"
          sx={{ color: "text.secondary", ml: "auto" }}
        >
          {refreshing
            ? "Updating from GitHub..."
            : refreshedLabel
              ? `Data refreshed ${refreshedLabel}`
              : ""}
        </Typography>
      </Box>
    </Box>
  );
};

export default ProjectsToolbar;
