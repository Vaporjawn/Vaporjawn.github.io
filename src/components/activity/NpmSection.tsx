/**
 * npm Packages Section
 * Displays recently published npm packages with metadata
 * @module components/activity/NpmSection
 */

import React from "react";
import {
  Box,
  Button,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import type { NpmSectionProps } from "./types";

import { ActivityErrorBanner } from "./ActivityErrorBanner";
import { ActivitySkeletonRows } from "./ActivitySkeletonRows";
import { NpmDownloadsSparkline } from "./NpmDownloadsSparkline";
import { relativeTime } from "./utils";

/**
 * npm packages section component
 * Shows a list of recently published packages with download statistics and a 30-day downloads sparkline
 *
 * @param props - Component props
 * @returns React component
 */
export const NpmSection: React.FC<NpmSectionProps> = ({
  packages,
  loading,
  error,
  onRetry,
  profileUrl,
}) => {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2 }}>
      <Stack spacing={2}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
          npm Packages
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          Recently published / updated packages.
        </Typography>
        {error && <ActivityErrorBanner message={error} onRetry={onRetry} />}
        {loading && packages.length === 0 && <ActivitySkeletonRows rows={4} label="Loading npm packages" />}
        {(packages.length > 0 || (!loading && !error)) && (
          <List dense aria-label="Recent npm packages" sx={{ width: "100%" }}>
            {packages.slice(0, 8).map((p) => (
              <React.Fragment key={p.name}>
                <ListItem
                  disableGutters
                  secondaryAction={
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <NpmDownloadsSparkline name={p.name} />
                      {p.npmUrl ? (
                        <IconButton
                          edge="end"
                          aria-label="open package"
                          size="small"
                          href={p.npmUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <OpenInNewIcon fontSize="inherit" />
                        </IconButton>
                      ) : null}
                    </Stack>
                  }
                >
                  <ListItemText
                    sx={{ pr: { xs: 14, sm: 16 } }}
                    primary={`${p.name} @ ${p.version}`}
                    secondary={[
                      p.description || "",
                      p.publishedAt ? ` • ${relativeTime(p.publishedAt)}` : "",
                      typeof p.weeklyDownloads === "number"
                        ? ` • ${p.weeklyDownloads.toLocaleString()} downloads/week`
                        : "",
                    ]
                      .filter(Boolean)
                      .join("")}
                    slotProps={{ primary: { variant: "body2" }, secondary: { variant: "caption" } }}
                  />
                </ListItem>
                <Divider component="li" sx={{ opacity: 0.2 }} />
              </React.Fragment>
            ))}
            {packages.length === 0 && (
              <Typography variant="body2" sx={{ opacity: 0.6, mt: 1 }}>
                No published packages.
              </Typography>
            )}
          </List>
        )}
        <Box>
          <Button
            variant="outlined"
            color="primary"
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View All on npm
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
};

export default NpmSection;
