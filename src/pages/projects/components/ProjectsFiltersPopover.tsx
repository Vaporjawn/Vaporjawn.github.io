import React from "react";
import {
  Badge,
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Popover,
  Select,
} from "@mui/material";
import { FilterList } from "@mui/icons-material";
import { getStatusLabel } from "../functions/getStatusLabel";
import type { ProjectsViewState } from "../hooks/useProjectsViewState";

interface ProjectsFiltersPopoverProps {
  view: ProjectsViewState;
  languages: string[];
  statuses: string[];
  categories: string[];
  /** Matching project counts per option, computed with every other filter applied. */
  languageCounts: Record<string, number>;
  statusCounts: Record<string, number>;
  categoryCounts: Record<string, number>;
}

/**
 * "Filters" button with a count badge and a popover holding the secondary filters: Language,
 * Status (only when at least two statuses exist), Category, and the Has demo and Active this year
 * toggles. Select options show their match counts and disable at zero.
 */
const ProjectsFiltersPopover: React.FC<ProjectsFiltersPopoverProps> = ({
  view,
  languages,
  statuses,
  categories,
  languageCounts,
  statusCounts,
  categoryCounts,
}) => {
  const { filters } = view;
  const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
  const activeCount = [
    filters.languageFilter !== "all",
    filters.statusFilter !== "all",
    filters.categoryFilter !== "all",
    filters.showOnlyDemo,
    filters.showOnlyActive,
  ].filter(Boolean).length;

  return (
    <>
      <Badge
        color="primary"
        badgeContent={activeCount}
        invisible={activeCount === 0}
      >
        <Button
          variant="outlined"
          size="small"
          startIcon={<FilterList />}
          aria-haspopup="dialog"
          aria-expanded={Boolean(anchor)}
          onClick={(event) => setAnchor(event.currentTarget)}
          sx={{ minHeight: 40 }}
        >
          Filters
        </Button>
      </Badge>
      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Box
          role="group"
          aria-label="Project filters"
          sx={{
            p: 2,
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
            width: { xs: 280, sm: 320 },
          }}
        >
          <FormControl size="small" fullWidth>
            <InputLabel id="projects-language-label">Language</InputLabel>
            <Select
              labelId="projects-language-label"
              id="projects-language"
              value={filters.languageFilter}
              label="Language"
              onChange={(event) => view.setLanguageFilter(event.target.value)}
            >
              <MenuItem value="all">All</MenuItem>
              {languages.map((language) => (
                <MenuItem
                  key={language}
                  value={language}
                  disabled={
                    (languageCounts[language] ?? 0) === 0 &&
                    filters.languageFilter !== language
                  }
                >
                  {language} ({languageCounts[language] ?? 0})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {statuses.length >= 2 && (
            <FormControl size="small" fullWidth>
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
          )}
          <FormControl size="small" fullWidth>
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
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            <Chip
              clickable
              label="Has demo"
              color={filters.showOnlyDemo ? "primary" : "default"}
              variant={filters.showOnlyDemo ? "filled" : "outlined"}
              aria-pressed={filters.showOnlyDemo}
              onClick={() => view.setShowOnlyDemo(!filters.showOnlyDemo)}
            />
            <Chip
              clickable
              label="Active this year"
              color={filters.showOnlyActive ? "primary" : "default"}
              variant={filters.showOnlyActive ? "filled" : "outlined"}
              aria-pressed={filters.showOnlyActive}
              onClick={() => view.setShowOnlyActive(!filters.showOnlyActive)}
            />
          </Box>
        </Box>
      </Popover>
    </>
  );
};

export default ProjectsFiltersPopover;
