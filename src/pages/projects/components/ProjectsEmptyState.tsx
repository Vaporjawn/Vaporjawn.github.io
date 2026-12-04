import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Code } from "@mui/icons-material";

interface ProjectsEmptyStateProps {
  onClearFilters: () => void;
}

/** Shown when the filters match no projects. */
const ProjectsEmptyState: React.FC<ProjectsEmptyStateProps> = ({
  onClearFilters,
}) => (
  <Box sx={{ textAlign: "center", py: 8 }}>
    <Code sx={{ fontSize: 60, color: "text.secondary", mb: 2 }} />
    <Typography variant="h6" gutterBottom sx={{ color: "text.secondary" }}>
      No projects found
    </Typography>
    <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
      Try adjusting your search criteria or filters
    </Typography>
    <Button variant="outlined" onClick={onClearFilters}>
      Clear filters
    </Button>
  </Box>
);

export default ProjectsEmptyState;
