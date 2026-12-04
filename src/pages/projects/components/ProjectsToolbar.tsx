import React, { useRef } from "react";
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
  useScrollTrigger,
} from "@mui/material";
import {
  Code,
  Launch,
  PushPin,
  Search,
  Star,
  TrendingUp,
  ViewAgenda,
  ViewList,
  ViewModule,
} from "@mui/icons-material";
import { HIDE_ON_SCROLL_THRESHOLD } from "../../../components/header/constants/headerLayout";
import { SORT_OPTIONS } from "../constants/sortOptions";
import { getStatusLabel } from "../functions/getStatusLabel";
import { hasActiveFilters } from "../functions/hasActiveFilters";
import type { ProjectsViewState } from "../hooks/useProjectsViewState";
import { useSlashToFocus } from "../hooks/useSlashToFocus";
import ProjectsFiltersPopover from "./ProjectsFiltersPopover";
import TagChip from "../../../components/TagChip/TagChip";
import type { NpmStatus } from "../types/NpmStatus";

interface ProjectsToolbarProps {
  view: ProjectsViewState;
  languages: string[];
  statuses: string[];
  categories: string[];
  /** Matching project counts per option, computed with every other filter applied. */
  languageCounts: Record<string, number>;
  statusCounts: Record<string, number>;
  categoryCounts: Record<string, number>;
  npmCount: number;
  /** Whether the npm data has arrived; the npm chip drops its count until then and hides if it failed. */
  npmStatus: NpmStatus;
  featuredCount: number;
  devpostCount: number;
  resultCount: number;
  /** How many of the results are currently rendered (the list loads in pages). */
  renderedCount: number;
  totalCount: number;
  /** True while live data refreshes behind cached or portfolio data. */
  refreshing: boolean;
  /** e.g. "5 minutes ago", when the GitHub data was last refreshed. */
  refreshedLabel?: string;
}

/**
 * Controls for the projects page. A compact bar (search with a "/" shortcut, one combined sort
 * select, a Filters popover and the Cards/Table/Compact switch) sticks below the site header,
 * following it up and down as it hides on scroll. Beneath it sit quick-view chips and the results
 * line with removable active-filter chips, a Clear all button and a polite live count.
 */
const ProjectsToolbar: React.FC<ProjectsToolbarProps> = ({
  view,
  languages,
  statuses,
  categories,
  languageCounts,
  statusCounts,
  categoryCounts,
  npmCount,
  npmStatus,
  featuredCount,
  devpostCount,
  resultCount,
  renderedCount,
  totalCount,
  refreshing,
  refreshedLabel,
}) => {
  const { filters } = view;
  const searchRef = useRef<HTMLInputElement>(null);
  useSlashToFocus(searchRef);
  const headerHidden = useScrollTrigger({
    threshold: HIDE_ON_SCROLL_THRESHOLD,
  });

  const filtersApplied = hasActiveFilters(filters);

  const sortValue = `${filters.sortBy}:${filters.sortOrder}`;
  /** True when the list is sorted by this key and direction. */
  const isSort = (key: string, order: string) =>
    filters.sortBy === key && filters.sortOrder === order;

  // 44px tall on touch-sized screens, compact on larger ones.
  const toggleChipSx = {
    height: { xs: 44, sm: 32 },
    "&:focus-visible": { outline: "2px solid currentColor", outlineOffset: 2 },
  } as const;
  // Unselected toggle text is #717171 on #f5f5f5 (4.47:1) by default, just under 4.5:1.
  const toggleGroupSx = {
    "& .MuiToggleButton-root": {
      minHeight: 44,
      minWidth: 44,
      color: "text.secondary",
    },
    "& .MuiToggleButton-root.Mui-selected": { color: "text.primary" },
  } as const;

  /** A pressable quick-view chip. */
  const renderQuickChip = (
    label: string,
    icon: React.ReactElement,
    pressed: boolean,
    onClick: () => void
  ) => (
    <Chip
      clickable
      icon={icon}
      label={label}
      color={pressed ? "primary" : "default"}
      variant={pressed ? "filled" : "outlined"}
      aria-pressed={pressed}
      onClick={onClick}
      sx={toggleChipSx}
    />
  );

  // A fragment, not a wrapper: position: sticky only works while the bar's parent stays on screen,
  // so the bar must be a direct child of the (tall) page container.
  return (
    <>
      <Box
        sx={{
          position: "sticky",
          top: headerHidden ? 8 : "calc(var(--header-height, 64px) + 8px)",
          zIndex: (theme) => theme.zIndex.appBar - 1,
          transition: "top 225ms ease",
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          alignItems: "center",
          p: 1,
          mb: 1.5,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          backgroundColor: (theme) => theme.palette.background.paper,
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        }}
      >
        <TextField
          size="small"
          label="Search projects"
          value={view.searchInput}
          inputRef={searchRef}
          onChange={(event) => view.setSearchInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              view.setSearchInput("");
              (event.target as HTMLInputElement).blur();
            }
          }}
          placeholder="Name, description, language, tech..."
          sx={{ flex: "1 1 220px", minWidth: 0 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
              endAdornment: view.searchInput ? undefined : (
                <InputAdornment position="end">
                  <Box
                    component="kbd"
                    aria-hidden="true"
                    sx={{
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: 0.5,
                      px: 0.75,
                      fontSize: "0.75rem",
                      color: "text.secondary",
                    }}
                  >
                    /
                  </Box>
                </InputAdornment>
              ),
            },
            htmlInput: { "aria-keyshortcuts": "/" },
          }}
        />
        <FormControl
          size="small"
          sx={{
            minWidth: { xs: 0, sm: 240 },
            flex: { xs: "1 1 160px", sm: "0 0 auto" },
          }}
        >
          <InputLabel id="projects-sort-label">Sort by</InputLabel>
          <Select
            labelId="projects-sort-label"
            id="projects-sort"
            value={sortValue}
            label="Sort by"
            onChange={(event) => {
              const option = SORT_OPTIONS.find(
                (candidate) =>
                  `${candidate.key}:${candidate.order}` === event.target.value
              );
              if (option) view.setSort(option.key, option.order);
            }}
          >
            {SORT_OPTIONS.map((option) => (
              <MenuItem
                key={`${option.key}:${option.order}`}
                value={`${option.key}:${option.order}`}
              >
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <ProjectsFiltersPopover
          view={view}
          languages={languages}
          statuses={statuses}
          categories={categories}
          languageCounts={languageCounts}
          statusCounts={statusCounts}
          categoryCounts={categoryCounts}
        />
        <ToggleButtonGroup
          value={view.viewMode}
          exclusive
          size="small"
          aria-label="View mode"
          sx={{ ...toggleGroupSx, ml: { sm: "auto" } }}
          onChange={(_, mode) => {
            if (mode !== null) view.setViewMode(mode);
          }}
        >
          <ToggleButton value="cards" aria-label="Card view" title="Card view">
            <ViewModule fontSize="small" />
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline" }, ml: 0.5 }}
            >
              Cards
            </Box>
          </ToggleButton>
          <ToggleButton
            value="compact"
            aria-label="Compact view"
            title="Compact view"
          >
            <ViewAgenda fontSize="small" />
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline" }, ml: 0.5 }}
            >
              Compact
            </Box>
          </ToggleButton>
          <ToggleButton
            value="table"
            aria-label="Table view"
            title="Table view"
          >
            <ViewList fontSize="small" />
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline" }, ml: 0.5 }}
            >
              Table
            </Box>
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* One row: quick filters, result count, active filter chips and refresh time share a
          wrapping flex line (the two inner boxes use display: contents) so the list starts higher. */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          alignItems: "center",
          mb: 1.5,
        }}
      >
        <Box sx={{ display: "contents" }}>
          {renderQuickChip(
            "Recently active",
            <TrendingUp />,
            isSort("activity", "desc"),
            () => view.setSort("activity", "desc")
          )}
          {renderQuickChip(
            "Most starred",
            <Star />,
            isSort("stars", "desc"),
            () => view.setSort("stars", "desc")
          )}
          {(npmStatus !== "failed" || filters.showOnlyNpm) &&
            renderQuickChip(
              npmStatus === "ok"
                ? `npm packages (${npmCount})`
                : "npm packages",
              <Code />,
              filters.showOnlyNpm,
              () => view.setShowOnlyNpm(!filters.showOnlyNpm)
            )}
          {renderQuickChip(
            `Featured (${featuredCount})`,
            <PushPin />,
            filters.showOnlyFeatured,
            () => view.setShowOnlyFeatured(!filters.showOnlyFeatured)
          )}
          {(devpostCount > 0 || filters.showOnlyDevpost) &&
            renderQuickChip(
              `Devpost (${devpostCount})`,
              <Launch />,
              filters.showOnlyDevpost,
              () => view.setShowOnlyDevpost(!filters.showOnlyDevpost)
            )}
        </Box>

        <Box sx={{ display: "contents" }}>
          <Typography
            variant="body2"
            aria-live="polite"
            sx={{ color: "text.secondary", ml: { md: 1 } }}
          >
            Showing {resultCount} of {totalCount} projects
            {renderedCount < resultCount ? `, ${renderedCount} loaded` : ""}
          </Typography>
          {filters.searchQuery.trim() !== "" && (
            <Chip
              size="small"
              label={`Search: ${filters.searchQuery}`}
              onDelete={() => view.setSearchInput("")}
            />
          )}
          {filters.languageFilter !== "all" && (
            <TagChip
              colorKey={filters.languageFilter}
              label={`Language: ${filters.languageFilter}`}
              onDelete={() => view.setLanguageFilter("all")}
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
          {filters.tags.map((tag) => (
            <TagChip
              key={tag}
              colorKey={tag}
              label={`Tag: ${tag}`}
              onDelete={() => view.removeTag(tag)}
            />
          ))}
          {filters.showOnlyDemo && (
            <Chip
              size="small"
              label="Has demo"
              onDelete={() => view.setShowOnlyDemo(false)}
            />
          )}
          {filters.showOnlyActive && (
            <Chip
              size="small"
              label="Active this year"
              onDelete={() => view.setShowOnlyActive(false)}
            />
          )}
          {filtersApplied && (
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
    </>
  );
};

export default ProjectsToolbar;
