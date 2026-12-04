import React from "react";
import { Paper, Skeleton } from "@mui/material";

/** Row placeholders shown in table view while data loads. */
const ProjectsTableSkeleton: React.FC = () => (
  <Paper sx={{ p: 2, mt: 2 }} aria-hidden="true">
    {Array.from({ length: 6 }, (_, index) => (
      <Skeleton key={index} variant="rounded" height={44} sx={{ mb: 1 }} />
    ))}
  </Paper>
);

export default ProjectsTableSkeleton;
