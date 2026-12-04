import React from "react";
import { Typography } from "@mui/material";

import { useNow } from "../../hooks/useNow";
import { relativeTime } from "./utils";

interface FreshnessLineProps {
  /** When the data on screen was fetched (ms), 0 or null when there is none */
  updatedAt: number | null;
}

/**
 * "Updated 3m ago" for the data on the page. One shared timer re-renders it every 30 seconds so the label never goes stale.
 *
 * @param props - The fetch time of the older source
 */
export const FreshnessLine: React.FC<FreshnessLineProps> = ({ updatedAt }) => {
  useNow(30_000);
  if (!updatedAt) return null;
  return (
    <Typography variant="caption" color="text.secondary" role="status">
      Updated {relativeTime(updatedAt)}
    </Typography>
  );
};
