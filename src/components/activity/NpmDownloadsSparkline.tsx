import React from "react";
import { Box } from "@mui/material";

import { useNpmDownloadsRange } from "../../hooks/useNpmPackages";
import { buildSparklinePath, getSparklinePoints } from "./utils";

interface NpmDownloadsSparklineProps {
  /** Package whose last 30 days of downloads are drawn */
  name: string;
}

const WIDTH = 80;
const HEIGHT = 24;

/**
 * Inline 30-day downloads sparkline for one package. While the data loads, or if it cannot be loaded, an empty box of the same size keeps the row layout steady.
 *
 * @param props - The package name
 */
export const NpmDownloadsSparkline: React.FC<NpmDownloadsSparklineProps> = ({ name }) => {
  const values = useNpmDownloadsRange(name);
  if (!values || values.length === 0) {
    return <Box aria-hidden="true" sx={{ width: WIDTH, height: HEIGHT, flex: "none" }} />;
  }
  const total = values.reduce((a, b) => a + b, 0);
  const points = getSparklinePoints(values, WIDTH, HEIGHT);
  const [endX, endY] = points[points.length - 1];
  return (
    <Box
      component="svg"
      role="img"
      aria-label={`${total.toLocaleString()} downloads in the last 30 days`}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      sx={{ width: WIDTH, height: HEIGHT, flex: "none", color: "primary.main" }}
    >
      <path d={buildSparklinePath(values, WIDTH, HEIGHT)} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={endX} cy={endY} r={2} fill="currentColor" />
    </Box>
  );
};
