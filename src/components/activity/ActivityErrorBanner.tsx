import React from "react";
import { Alert, Button } from "@mui/material";

interface ActivityErrorBannerProps {
  /** Sentence describing the failure */
  message: string;
  /** Called when the visitor presses Retry */
  onRetry: () => void;
}

/**
 * Inline warning shown above data that is already on screen when the latest fetch failed, with a Retry button.
 *
 * @param props - Message and retry callback
 */
export const ActivityErrorBanner: React.FC<ActivityErrorBannerProps> = ({ message, onRetry }) => (
  <Alert
    severity="warning"
    sx={{ mb: 2 }}
    action={
      <Button color="inherit" size="small" onClick={onRetry}>
        Retry
      </Button>
    }
  >
    {message}
  </Alert>
);
