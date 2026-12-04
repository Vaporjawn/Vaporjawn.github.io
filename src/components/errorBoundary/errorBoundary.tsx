import { Component, ErrorInfo, ReactNode } from "react";
import { Typography } from "@mui/material";
import {
  ErrorOutlined as ErrorOutline,
  CloudOff as CloudOffIcon,
} from "@mui/icons-material";
import { ERROR_CONTENT } from "../../pages/error/errorContent";
import { ErrorPageLayout } from "../../pages/error/ErrorPageLayout";
import { isChunkLoadError } from "../../utils/isChunkLoadError";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * Catches render-time errors anywhere below it and shows a full-page fallback.
 * Failed lazy-chunk loads (usually a stale deploy or lost connection) get their
 * own message, since reloading fixes them. Must render inside ThemeProvider.
 */
class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  private handleRefresh = () => {
    window.location.reload();
  };

  public render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { error } = this.state;
    const chunkFailure = isChunkLoadError(error);
    const { 500: content } = ERROR_CONTENT;

    return (
      <ErrorPageLayout
        icon={
          chunkFailure ? (
            <CloudOffIcon aria-hidden sx={{ fontSize: 80 }} />
          ) : (
            <ErrorOutline aria-hidden sx={{ fontSize: 80 }} />
          )
        }
        title={chunkFailure ? "This page could not be loaded" : content.title}
        description={
          chunkFailure
            ? "The site may have been updated or your connection dropped. Reload to get the latest version."
            : "We apologize for the inconvenience. The page has encountered an error."
        }
        actions={[
          { label: "Reload Page", onClick: this.handleRefresh },
          { label: "Go Home", href: "/", variant: "outlined" },
        ]}
      >
        {import.meta.env.DEV && error && (
          <Typography
            variant="body2"
            component="pre"
            sx={{
              maxWidth: 600,
              overflow: "auto",
              p: 2,
              borderRadius: 1,
              bgcolor: "rgba(0,0,0,0.35)",
              textAlign: "left",
            }}
          >
            {error.toString()}
          </Typography>
        )}
      </ErrorPageLayout>
    );
  }
}

export default ErrorBoundary;
