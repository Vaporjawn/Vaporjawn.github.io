import React, { useMemo } from "react";
import { Box, Link, Typography } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import { useGithubRepos } from "../../../hooks/useGithubRepos";
import { formatRelativeTime } from "../utils/formatRelativeTime";

/** Height reserved while repositories load, so the footer does not shift when the line appears. */
const ROW_HEIGHT_PX = 24;

/**
 * One-line "currently" strip: the most recently pushed public repository and when it was pushed.
 * It reserves its height while loading and renders nothing if the lookup fails or finds no repos,
 * so the rest of the footer never depends on it.
 *
 * @returns The strip, a placeholder of equal height, or null
 */
export const FooterNowStrip: React.FC = () => {
  const { repos, error, lastUpdated } = useGithubRepos();

  const latest = useMemo(() => {
    let best: { name: string; htmlUrl: string; pushedAt: string } | null = null;
    for (const repo of repos) {
      const pushedAt = repo.pushedAt ?? repo.updatedAt;
      if (!pushedAt || Number.isNaN(Date.parse(pushedAt))) continue;
      if (!best || Date.parse(pushedAt) > Date.parse(best.pushedAt)) {
        best = { name: repo.name, htmlUrl: repo.htmlUrl, pushedAt };
      }
    }
    return best;
  }, [repos]);

  if (error) return null;
  if (!latest) {
    // Still waiting for the first result: hold the space. A finished lookup with no repos collapses.
    return lastUpdated === null ? (
      <Box aria-hidden="true" data-testid="footer-now-placeholder" sx={{ minHeight: ROW_HEIGHT_PX }} />
    ) : null;
  }

  return (
    <Box
      data-testid="footer-now-strip"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: { xs: "center", md: "flex-start" },
        gap: 1,
        minHeight: ROW_HEIGHT_PX,
      }}
    >
      <CodeIcon fontSize="small" sx={{ color: "common.white" }} />
      <Typography variant="body2" sx={{ color: "common.white", fontSize: "0.875rem" }}>
        Last pushed:{" "}
        <Link
          href={latest.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: "common.white", fontWeight: 600 }}
        >
          {latest.name}
        </Link>{" "}
        {formatRelativeTime(latest.pushedAt)}
      </Typography>
    </Box>
  );
};
