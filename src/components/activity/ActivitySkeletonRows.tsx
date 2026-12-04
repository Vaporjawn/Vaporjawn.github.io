import React from "react";
import { Skeleton, Stack } from "@mui/material";

interface ActivitySkeletonRowsProps {
  /** Number of placeholder rows (default 5) */
  rows?: number;
  /** Accessible name for the loading region */
  label: string;
}

/**
 * Placeholder rows shaped like real list rows, shown only while there is no data yet.
 *
 * @param props - Row count and accessible label
 */
export const ActivitySkeletonRows: React.FC<ActivitySkeletonRowsProps> = ({ rows = 5, label }) => (
  <Stack spacing={1.5} role="status" aria-label={label} aria-busy="true">
    {Array.from({ length: rows }, (_, i) => (
      <Stack key={i} direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Skeleton variant="circular" width={28} height={28} />
        <Stack sx={{ flex: 1 }}>
          <Skeleton variant="text" width="70%" />
          <Skeleton variant="text" width="35%" />
        </Stack>
      </Stack>
    ))}
  </Stack>
);
