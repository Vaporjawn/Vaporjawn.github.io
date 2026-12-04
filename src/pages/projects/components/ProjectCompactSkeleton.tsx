import React from "react";
import { Box, Skeleton } from "@mui/material";

/** Placeholder rows with the footprint of the compact view, shown while data loads. */
const ProjectCompactSkeleton: React.FC = () => (
  <Box
    aria-hidden="true"
    sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1 }}
  >
    {Array.from({ length: 8 }, (_, index) => (
      <Skeleton
        key={index}
        variant="rectangular"
        height={56}
        sx={{ mb: "1px" }}
      />
    ))}
  </Box>
);

export default ProjectCompactSkeleton;
