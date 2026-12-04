import React, { useMemo } from "react";
import { Box, Chip, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import { useGithubRepos } from "../../../hooks/useGithubRepos";
import { formatRelativeTime } from "../utils/formatRelativeTime";
import { GlassPill, LiveDot } from "../styledComponents";

/** Height reserved while repositories load, so the footer does not shift when the line appears. */
const ROW_HEIGHT_PX = 38;

/**
 * One-line "currently" pill: a live dot, the most recently pushed public repository (as a link chip)
 * and when it was pushed.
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
      <GlassPill>
        <LiveDot aria-hidden="true" />
        <Typography
          component="span"
          variant="caption"
          sx={{
            color: "rgba(255,255,255,0.75)",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Last pushed
        </Typography>
        <Chip
          component="a"
          href={latest.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          clickable
          size="small"
          icon={<GitHubIcon />}
          label={latest.name}
          sx={{
            color: "common.white",
            fontWeight: 600,
            minHeight: { xs: 44, md: 24 },
            bgcolor: "rgba(255,255,255,0.16)",
            "& .MuiChip-icon": { color: "common.white" },
            "&:hover": { bgcolor: "rgba(255,255,255,0.28)" },
          }}
        />
        <Typography component="span" variant="body2" sx={{ color: "rgba(255,255,255,0.85)" }}>
          {formatRelativeTime(latest.pushedAt)}
        </Typography>
      </GlassPill>
    </Box>
  );
};
