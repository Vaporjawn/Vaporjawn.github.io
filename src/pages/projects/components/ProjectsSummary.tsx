import React, { useMemo } from "react";
import { Box, Typography } from "@mui/material";
import { buildLanguageBreakdown } from "../functions/buildLanguageBreakdown";
import { getFreshness } from "../functions/getFreshness";
import { getLanguageColor } from "../functions/getLanguageColor";
import { shortNumber } from "../functions/shortNumber";
import type { NpmStatus } from "../types/NpmStatus";
import type { UnifiedProject } from "../types/UnifiedProject";

interface ProjectsSummaryProps {
  projects: UnifiedProject[];
  /** Language currently filtered to, or "all". */
  activeLanguage: string;
  /** Sets the language filter (toggling off with "all"). */
  onSelectLanguage: (language: string) => void;
  /** Whether the npm data has arrived; the downloads tile shows a dash until it has. */
  npmStatus: NpmStatus;
}

/**
 * Overview strip: project count, total GitHub stars, total weekly npm downloads, how many projects
 * are active, maintained or dormant, and one stacked bar of the top five languages. Each language
 * segment is a button that filters the list; a visually hidden list repeats the counts as text.
 */
const ProjectsSummary: React.FC<ProjectsSummaryProps> = ({
  projects,
  activeLanguage,
  onSelectLanguage,
  npmStatus,
}) => {
  const stats = useMemo(() => {
    const fresh = { active: 0, maintained: 0, dormant: 0 };
    let stars = 0;
    let downloads = 0;
    for (const project of projects) {
      stars += project.stars ?? 0;
      downloads += project.downloadsPerWeek ?? 0;
      const level = getFreshness(project.lastActivityAt)?.level;
      if (level) fresh[level] += 1;
    }
    return {
      fresh,
      stars,
      downloads,
      segments: buildLanguageBreakdown(projects),
    };
  }, [projects]);

  if (projects.length === 0) return null;

  const downloadsValue =
    npmStatus === "ok" ? (shortNumber(stats.downloads) ?? "0") : "\u2014";
  const downloadsHint =
    npmStatus === "loading"
      ? "Loading npm download counts"
      : npmStatus === "failed"
        ? "npm download counts are unavailable right now"
        : undefined;
  const tiles: { label: string; value: string; hint?: string }[] = [
    { label: "Projects", value: String(projects.length) },
    { label: "GitHub stars", value: shortNumber(stats.stars) ?? "0" },
    {
      label: "npm downloads / week",
      value: downloadsValue,
      hint: downloadsHint,
    },
    { label: "Active (30 days)", value: String(stats.fresh.active) },
    { label: "Maintained (1 year)", value: String(stats.fresh.maintained) },
    { label: "Dormant", value: String(stats.fresh.dormant) },
  ];

  return (
    <Box component="section" aria-label="Projects overview" sx={{ mb: 2 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            md: "repeat(6, 1fr)",
          },
          gap: 1,
          mb: 1.5,
        }}
      >
        {tiles.map((tile) => (
          <Box
            key={tile.label}
            title={tile.hint}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
              px: 1.5,
              py: 1,
            }}
          >
            <Typography
              variant="h6"
              component="p"
              sx={{ lineHeight: 1.2, fontWeight: 700 }}
            >
              {tile.value}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {tile.label}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          display: "flex",
          height: { xs: 44, md: 28 },
          borderRadius: 1,
          overflow: "hidden",
          gap: "2px",
        }}
      >
        {stats.segments.map((segment) => {
          const selected =
            segment.language !== undefined &&
            segment.language.toLowerCase() === activeLanguage.toLowerCase();
          const color =
            getLanguageColor(segment.language) ?? "rgba(128,128,128,0.55)";
          const text = `${segment.label}: ${segment.count} ${segment.count === 1 ? "project" : "projects"}`;
          return segment.language ? (
            <Box
              key={segment.label}
              component="button"
              type="button"
              aria-pressed={selected}
              aria-label={`${text}. ${selected ? "Clear language filter" : "Filter by this language"}`}
              title={text}
              onClick={() =>
                onSelectLanguage(
                  selected ? "all" : (segment.language as string)
                )
              }
              sx={{
                flexGrow: segment.count,
                flexBasis: 0,
                minWidth: { xs: 44, md: 6 },
                border: 0,
                cursor: "pointer",
                backgroundColor: color,
                outline: selected ? "2px solid currentColor" : "none",
                outlineOffset: -2,
                opacity: activeLanguage !== "all" && !selected ? 0.45 : 1,
                "&:focus-visible": {
                  outline: "2px solid currentColor",
                  outlineOffset: -2,
                },
              }}
            />
          ) : (
            <Box
              key={segment.label}
              title={text}
              sx={{
                flexGrow: segment.count,
                flexBasis: 0,
                minWidth: 6,
                backgroundColor: color,
              }}
            />
          );
        })}
      </Box>
      <Box
        component="ul"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          listStyle: "none",
          p: 0,
          m: 0,
          mt: 0.75,
        }}
      >
        {stats.segments.map((segment) => (
          <Box
            component="li"
            key={segment.label}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              fontSize: "0.8rem",
              color: "text.secondary",
            }}
          >
            <Box
              component="span"
              aria-hidden="true"
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor:
                  getLanguageColor(segment.language) ??
                  "rgba(128,128,128,0.55)",
              }}
            />
            {segment.label} {segment.count}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ProjectsSummary;
