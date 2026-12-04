import React from "react";
import { Alert, Button } from "@mui/material";
import { Refresh } from "@mui/icons-material";

interface ProjectsErrorAlertProps {
  onRetry: () => void;
  onDismiss: () => void;
}

/** Warning shown when live GitHub data could not be loaded, with a Retry button. */
const ProjectsErrorAlert: React.FC<ProjectsErrorAlertProps> = ({
  onRetry,
  onDismiss,
}) => (
  <Alert
    severity="warning"
    onClose={onDismiss}
    sx={{ mb: 2 }}
    action={
      <Button
        color="inherit"
        size="small"
        startIcon={<Refresh />}
        onClick={onRetry}
      >
        Retry
      </Button>
    }
  >
    Live GitHub data could not be loaded, so only portfolio projects and any
    cached data are shown.
  </Alert>
);

export default ProjectsErrorAlert;
