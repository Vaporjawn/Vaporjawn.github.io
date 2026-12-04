import React, { useEffect, useMemo, useRef } from "react";
import { Box, Paper, Stack, Typography, alpha, useTheme } from "@mui/material";

import type { ContributionDay } from "../types";
import { currentStreak } from "./currentStreak";
import { levelForCount } from "./levelForCount";
import { longestStreak } from "./longestStreak";
import { monthLabelsForWeeks } from "./monthLabelsForWeeks";
import { weeksFromDays } from "./weeksFromDays";

interface ContributionCalendarProps {
  /** Daily contribution counts from the build-time snapshot; nothing is drawn when empty */
  days: ContributionDay[];
  /** Today as YYYY-MM-DD, injectable for tests */
  todayKey?: string;
}

const CELL = 11;
const GAP = 3;
const LEFT = 28;
const TOP = 16;
const STEP = CELL + GAP;
const LEVEL_ALPHA = [0, 0.3, 0.5, 0.75, 1];
const WEEKDAY_LABELS: Record<number, string> = { 1: "Mon", 3: "Wed", 5: "Fri" };

const hidden = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  p: 0,
  m: 0,
} as const;

/**
 * Year-long contribution calendar (a heatmap of 53 week columns by 7 weekday rows) with current streak, longest streak and the year's total. It starts scrolled to the newest week, reads per-cell counts from a tooltip and gives screen readers a list of weekly totals. Draws nothing when there is no data, so no placeholder numbers are ever shown.
 *
 * @param props - Daily counts and an optional clock
 */
export const ContributionCalendar: React.FC<ContributionCalendarProps> = ({ days, todayKey }) => {
  const theme = useTheme();
  const scrollRef = useRef<HTMLDivElement>(null);
  const weeks = useMemo(() => weeksFromDays(days), [days]);
  const labels = useMemo(() => monthLabelsForWeeks(weeks), [weeks]);
  const max = useMemo(() => Math.max(0, ...days.map((d) => d.count)), [days]);
  const total = useMemo(() => days.reduce((sum, d) => sum + d.count, 0), [days]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
  }, [weeks]);

  if (weeks.length === 0) return null;

  const width = LEFT + weeks.length * STEP;
  const height = TOP + 7 * STEP;
  /** Picks a cell color: a faint neutral for no contributions, otherwise the theme's success color at the day's level. */
  const fillFor = (count: number) =>
    count <= 0
      ? alpha(theme.palette.text.primary, 0.1)
      : alpha(theme.palette.success.main, LEVEL_ALPHA[levelForCount(count, max)]);

  return (
    <Paper variant="outlined" component="section" aria-labelledby="contributions-heading" sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2 }}>
      <Typography id="contributions-heading" variant="h5" component="h2" sx={{ fontWeight: 600, mb: 1 }}>
        Contributions
      </Typography>
      <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap", mb: 2 }}>
        {[
          ["Current streak", `${currentStreak(days, todayKey)} days`],
          ["Longest streak", `${longestStreak(days)} days`],
          ["Total", total.toLocaleString()],
        ].map(([label, value]) => (
          <Box key={label}>
            <Typography variant="caption" color="text.secondary" component="div">
              {label}
            </Typography>
            <Typography variant="h6" component="div" sx={{ fontVariantNumeric: "tabular-nums" }}>
              {value}
            </Typography>
          </Box>
        ))}
      </Stack>
      <Box ref={scrollRef} sx={{ overflowX: "auto", pb: 1 }}>
        <svg role="img" aria-label={`Contribution calendar, ${total} contributions`} width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          {labels.map((label, i) =>
            label ? (
              <text key={`m${i}`} x={LEFT + i * STEP} y={10} fontSize={10} fill={theme.palette.text.secondary}>
                {label}
              </text>
            ) : null
          )}
          {Object.entries(WEEKDAY_LABELS).map(([row, label]) => (
            <text key={label} x={0} y={TOP + Number(row) * STEP + CELL - 1} fontSize={10} fill={theme.palette.text.secondary}>
              {label}
            </text>
          ))}
          {weeks.map((week, wi) =>
            week.map((day, di) =>
              day ? (
                <rect key={day.date} x={LEFT + wi * STEP} y={TOP + di * STEP} width={CELL} height={CELL} rx={2} fill={fillFor(day.count)}>
                  <title>
                    {`${day.count} contribution${day.count === 1 ? "" : "s"} on ${new Date(`${day.date}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}`}
                  </title>
                </rect>
              ) : null
            )
          )}
        </svg>
      </Box>
      <Box component="ul" aria-label="Weekly contribution totals" sx={hidden}>
        {weeks.map((week) => {
          const first = week.find((d): d is ContributionDay => d !== null);
          const sum = week.reduce((s, d) => s + (d?.count ?? 0), 0);
          return first ? <li key={first.date}>{`Week of ${first.date}: ${sum} contributions`}</li> : null;
        })}
      </Box>
    </Paper>
  );
};
