/**
 * GitHubStatsChart is one compact card with the live GitHub numbers: total stars, forks and
 * repositories in a single row, and the language mix as a stacked bar with a legend underneath.
 *
 * Data comes from `useGithubRepos()` / the profile snapshot through the `stats`, `languageData`,
 * `loading` and `error` props (see `homePage.tsx` and `utils/githubStatsUtils`). Loading and error
 * states never fall back to made-up numbers.
 *
 * @component
 */
import React from "react";
import { Alert, Box, Divider, Paper, Skeleton, Tooltip, Typography, alpha, useTheme } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import ForkRightIcon from "@mui/icons-material/ForkRight";
import CodeIcon from "@mui/icons-material/Code";
import StatCard from "./components/StatCard";
import type { RepoStats, LanguageSlice } from "./utils/githubStatsUtils";

interface GitHubStatsChartProps {
  title?: string;
  languageData?: LanguageSlice[];
  stats?: RepoStats;
  /** True while the live GitHub data is being fetched */
  loading?: boolean;
  /** Set when the live fetch failed; shown instead of the dashboard */
  error?: string | null;
  /** What each slice's value counts: repositories (default) or lines of code. */
  valueUnit?: "repo" | "line";
  /** Small print under the title saying where the numbers come from. */
  caption?: string;
}

const defaultLanguageData: LanguageSlice[] = [];

const defaultStats: RepoStats = { totalStars: 0, totalForks: 0, totalRepos: 0 };

/**
 * Renders the GitHub stats card.
 *
 * @param props - Title, data, loading and error state, unit and caption
 * @returns The card, an error alert, or a skeleton
 */
const GitHubStatsChart: React.FC<GitHubStatsChartProps> = ({
  title = "GitHub Stats",
  languageData = defaultLanguageData,
  stats = defaultStats,
  loading = false,
  error = null,
  valueUnit = "repo",
  caption,
}) => {
  const theme = useTheme();
  const total = languageData.reduce((sum, d) => sum + d.value, 0);

  /**
   * A slice's share as text: whole percent for repos, one decimal for lines.
   *
   * @param value - The slice's raw value
   * @returns The percentage without the percent sign
   */
  const percentOf = (value: number) => {
    if (total <= 0) return "0";
    const percent = (value / total) * 100;
    return valueUnit === "line" ? percent.toFixed(1) : String(Math.round(percent));
  };

  /**
   * Hover text for a slice, with its unit and share.
   *
   * @param slice - The language slice
   * @returns Tooltip text
   */
  const describeSlice = (slice: LanguageSlice) => {
    const unit = valueUnit === "line" ? "line" : "repo";
    return `${slice.name}: ${slice.value.toLocaleString()} ${unit}${slice.value === 1 ? "" : "s"} (${percentOf(slice.value)}%)`;
  };

  if (error) {
    return (
      <Alert severity="error" sx={{ maxWidth: 600, mx: "auto" }}>
        Couldn't load live GitHub stats right now ({error}). Try refreshing the page in a bit.
      </Alert>
    );
  }

  return (
    <Paper
      variant="outlined"
      sx={{ maxWidth: 860, mx: "auto", p: { xs: 2, md: 2.5 }, borderRadius: 2, bgcolor: alpha(theme.palette.background.paper, 0.6) }}
    >
      <Box sx={{ display: "flex", alignItems: "baseline", flexWrap: "wrap", columnGap: 1.5, mb: 1.5 }}>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        {caption && (
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            {caption}
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          alignItems: "center",
          gap: { xs: 1, sm: 2 },
          mb: 2,
        }}
      >
        {loading ? (
          [0, 1, 2].map((i) => <Skeleton key={i} variant="rounded" height={44} />)
        ) : (
          <>
            <StatCard icon={<StarIcon />} label="Total Stars" value={stats.totalStars.toLocaleString()} color={theme.palette.warning.main} />
            <StatCard icon={<ForkRightIcon />} label="Total Forks" value={stats.totalForks.toLocaleString()} color={theme.palette.info.main} />
            <StatCard icon={<CodeIcon />} label="Repositories" value={stats.totalRepos} color={theme.palette.primary.main} />
          </>
        )}
      </Box>

      <Divider sx={{ mb: 1.5 }} />

      <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 600, mb: 1 }}>
        Language Distribution
      </Typography>
      {loading ? (
        <Skeleton variant="rounded" height={64} />
      ) : languageData.length === 0 ? (
        <Typography variant="body2" sx={{ color: "text.secondary", py: 1 }}>
          No language data available yet.
        </Typography>
      ) : (
        <>
          <Box
            role="img"
            aria-label={`Language distribution: ${languageData.map((d) => `${d.name} ${percentOf(d.value)}%`).join(", ")}`}
            sx={{ display: "flex", height: 12, borderRadius: 6, overflow: "hidden", gap: "2px", mb: 1.25 }}
          >
            {languageData.map((slice) => (
              <Tooltip key={slice.name} title={describeSlice(slice)} arrow>
                <Box sx={{ flexGrow: slice.value, flexBasis: 0, minWidth: 3, bgcolor: slice.color }} />
              </Tooltip>
            ))}
          </Box>
          <Box component="ul" sx={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", listStyle: "none", m: 0, p: 0 }}>
            {languageData.map((slice) => (
              <Box component="li" key={slice.name} sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: slice.color, flexShrink: 0 }} />
                <Typography variant="body2">
                  {slice.name} <Box component="span" sx={{ color: "text.secondary" }}>{percentOf(slice.value)}%</Box>
                </Typography>
              </Box>
            ))}
          </Box>
        </>
      )}
    </Paper>
  );
};

export default GitHubStatsChart;
