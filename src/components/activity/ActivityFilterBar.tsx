import React from "react";
import { Box, Button, Chip, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";

import { ALL_KINDS } from "./kindMeta";
import type { ActivityFilters, ActivityKind, ActivitySource } from "./types";
import { getDefaultVisibleKinds, getKindMeta, isFiltersActive, toggleKind } from "./utils";

interface ActivityFilterBarProps {
  /** Current filters */
  filters: ActivityFilters;
  /** Events per kind among those passing the other filters */
  counts: Partial<Record<ActivityKind, number>>;
  /** Repositories and packages present in the data */
  repos: string[];
  /** Sources present in the data */
  sources: ActivitySource[];
  /** Called with the next filters */
  onChange: (next: ActivityFilters) => void;
}

/**
 * Filter controls above the timeline. The kind chips are also the legend: each shows its icon color, its label and how many rows it would reveal.
 *
 * @param props - Filters, counts, option lists and the change callback
 */
export const ActivityFilterBar: React.FC<ActivityFilterBarProps> = ({ filters, counts, repos, sources, onChange }) => {
  const visible = filters.kinds ?? getDefaultVisibleKinds();
  const hidden = ALL_KINDS.filter((k) => !visible.includes(k)).reduce((sum, k) => sum + (counts[k] ?? 0), 0);
  const shownKinds = ALL_KINDS.filter((k) => (counts[k] ?? 0) > 0 || (filters.kinds !== null && visible.includes(k)));
  return (
    <Stack spacing={1.5} sx={{ mb: 2 }}>
      <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap", alignItems: "center" }} role="group" aria-label="Filter by kind">
        {shownKinds.map((kind) => {
          const meta = getKindMeta(kind);
          const on = visible.includes(kind);
          return (
            <Chip
              key={kind}
              size="small"
              icon={<meta.Icon />}
              label={`${meta.label} ${counts[kind] ?? 0}`}
              color={meta.color}
              variant={on ? "filled" : "outlined"}
              onClick={() => onChange(toggleKind(filters, kind))}
              aria-pressed={on}
            />
          );
        })}
        {filters.kinds === null && hidden > 0 && (
          <Typography variant="caption" color="text.secondary">
            +{hidden} hidden
          </Typography>
        )}
      </Stack>
      <Stack direction={{ xs: "column", md: "row" }} spacing={1.5} sx={{ alignItems: { md: "center" } }}>
        <ToggleButtonGroup
          size="small"
          exclusive
          value={filters.source}
          onChange={(_, value: ActivityFilters["source"] | null) => value && onChange({ ...filters, source: value })}
          aria-label="Filter by source"
        >
          <ToggleButton value="all">All</ToggleButton>
          {sources.map((source) => (
            <ToggleButton key={source} value={source}>
              {source}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
        <TextField
          select
          size="small"
          label="Repository"
          value={filters.repo}
          onChange={(e) => onChange({ ...filters, repo: e.target.value })}
          slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
          sx={{ minWidth: 200 }}
        >
          <option value="">All repositories</option>
          {repos.map((repo) => (
            <option key={repo} value={repo}>
              {repo}
            </option>
          ))}
        </TextField>
        <TextField
          size="small"
          type="search"
          label="Search activity"
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
          sx={{ flex: 1, minWidth: 180 }}
        />
        {isFiltersActive(filters) && (
          <Box>
            <Button size="small" onClick={() => onChange({ kinds: null, source: "all", repo: "", query: "" })}>
              Clear filters
            </Button>
          </Box>
        )}
      </Stack>
    </Stack>
  );
};
