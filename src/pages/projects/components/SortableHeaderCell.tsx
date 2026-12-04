import React from "react";
import { TableCell, TableSortLabel } from "@mui/material";
import type { ProjectSortKey, ProjectSortOrder } from "../types/ProjectFilters";

type AccentColor = "pink" | "purple" | "blueGreen" | "green";

interface SortableHeaderCellProps {
  label: string;
  sortKey: ProjectSortKey;
  /** Column currently sorted by. */
  activeKey: ProjectSortKey;
  order: ProjectSortOrder;
  onSort: (key: ProjectSortKey) => void;
  accent: AccentColor;
  align?: "left" | "center" | "right";
  minWidth?: number;
  width?: string;
}

/**
 * Header cell with a sort control. The active column (and any column on
 * hover or keyboard focus) takes its accent color from the vaporwave palette,
 * and aria-sort announces the active direction.
 */
const SortableHeaderCell: React.FC<SortableHeaderCellProps> = ({
  label,
  sortKey,
  activeKey,
  order,
  onSort,
  accent,
  align = "left",
  minWidth,
  width,
}) => {
  const active = activeKey === sortKey;
  return (
    <TableCell
      align={align}
      sortDirection={active ? order : false}
      sx={{ minWidth, width }}
    >
      <TableSortLabel
        active={active}
        direction={active ? order : "desc"}
        onClick={() => onSort(sortKey)}
        sx={{
          color: "inherit",
          "&&:hover, &&.Mui-active, &&:focus-visible": {
            color: (theme) => theme.palette.vaporwave[accent],
          },
          "& .MuiTableSortLabel-icon": { color: "inherit !important" },
        }}
      >
        {label}
      </TableSortLabel>
    </TableCell>
  );
};

export default SortableHeaderCell;
