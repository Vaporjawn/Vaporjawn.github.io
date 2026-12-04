import React from "react";
import { Box, Card, CardContent, Skeleton } from "@mui/material";

/** Placeholder with the same footprint as a ProjectCard (16:9 image, title, meta, description, chips, icon row), shown while data loads. */
const ProjectCardSkeleton: React.FC = () => (
  <Card variant="outlined" sx={{ height: "100%" }} aria-hidden="true">
    <Skeleton
      variant="rectangular"
      sx={{ aspectRatio: "16 / 9", width: "100%", height: "auto" }}
    />
    <CardContent>
      <Skeleton variant="text" width="60%" height={32} />
      <Skeleton variant="text" width="45%" />
      <Skeleton variant="text" />
      <Skeleton variant="text" width="80%" sx={{ mb: 1 }} />
      <Box sx={{ display: "flex", gap: 0.5, mb: 1.5 }}>
        <Skeleton variant="rounded" width={48} height={24} />
        <Skeleton variant="rounded" width={64} height={24} />
      </Box>
      <Box sx={{ display: "flex", gap: 1 }}>
        <Skeleton variant="circular" width={28} height={28} />
        <Skeleton variant="circular" width={28} height={28} />
      </Box>
    </CardContent>
  </Card>
);

export default ProjectCardSkeleton;
