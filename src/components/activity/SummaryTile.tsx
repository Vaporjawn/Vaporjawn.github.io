import React from "react";
import { Paper, Skeleton, Typography } from "@mui/material";

interface SummaryTileProps {
  /** What the number is */
  label: string;
  /** The figure; null shows "No data" */
  value: string | null;
  /** Short clarification such as the window the figure covers */
  caption?: string;
  /** Show a skeleton instead of the value */
  loading?: boolean;
}

/**
 * One tile in the summary strip: a big tabular number with its label.
 *
 * @param props - Label, value, optional caption and loading flag
 */
export const SummaryTile: React.FC<SummaryTileProps> = ({ label, value, caption, loading }) => (
  <Paper variant="outlined" sx={{ p: 1.5, height: "100%", borderRadius: 2 }}>
    <Typography variant="caption" color="text.secondary" component="div">
      {label}
    </Typography>
    {loading ? (
      <Skeleton variant="text" width="60%" sx={{ fontSize: "1.5rem" }} />
    ) : (
      <Typography
        variant="h5"
        component="div"
        sx={{
          fontWeight: 700,
          fontVariantNumeric: "tabular-nums",
          color: value === null ? "text.disabled" : "text.primary",
        }}
      >
        {value ?? "No data"}
      </Typography>
    )}
    {caption && !loading && (
      <Typography variant="caption" color="text.secondary" component="div">
        {caption}
      </Typography>
    )}
  </Paper>
);
