import React from "react";
import { Box, Card, CardContent, Skeleton } from "@mui/material";

/** Placeholder with the same footprint as a ProjectCard, shown while data loads. */
const ProjectCardSkeleton: React.FC = () => (
  <Card elevation={2} sx={{ height: "100%" }} aria-hidden="true">
    <CardContent>
      <Skeleton variant="text" width="60%" height={32} />
      <Skeleton variant="text" width="30%" />
      <Box sx={{ display: "flex", gap: 0.5, my: 1.5 }}>
        <Skeleton variant="rounded" width={48} height={24} />
        <Skeleton variant="rounded" width={64} height={24} />
      </Box>
      <Skeleton variant="text" />
      <Skeleton variant="text" />
      <Skeleton variant="text" width="80%" sx={{ mb: 2 }} />
      <Box sx={{ display: "flex", gap: 1 }}>
        <Skeleton variant="rounded" width={88} height={30} />
        <Skeleton variant="rounded" width={72} height={30} />
      </Box>
    </CardContent>
  </Card>
);

export default ProjectCardSkeleton;
