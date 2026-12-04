/**
 * StatCard shows one statistic inline: a small icon, the value and its label, side by side.
 *
 * @component
 */
import React from "react";
import { Box, Typography } from "@mui/material";

interface StatCardProps {
  /** Icon element shown before the value */
  icon: React.ReactNode;
  /** Label text describing the statistic */
  label: string;
  /** Numeric or string value to display */
  value: number | string;
  /** Theme colour for the icon and value text */
  color: string;
}

/**
 * Renders an icon, a bold value and a label in one compact row.
 *
 * @param props - Icon, label, value and colour
 * @returns The stat element
 */
const StatCard: React.FC<StatCardProps> = ({ icon, label, value, color }) => (
  <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, minWidth: 0 }}>
    <Box sx={{ color, display: "flex", flexShrink: 0 }}>{icon}</Box>
    <Box sx={{ minWidth: 0 }}>
      <Typography variant="h6" component="p" sx={{ fontWeight: 700, lineHeight: 1.1, color }}>
        {value}
      </Typography>
      <Typography variant="caption" sx={{ color: "text.secondary" }}>
        {label}
      </Typography>
    </Box>
  </Box>
);

export default StatCard;
