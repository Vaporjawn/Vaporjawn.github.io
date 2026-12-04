import { useTheme } from "@mui/material/styles";
import { useMemo } from "react";
import type { ParallaxBackgroundConfig } from "./ParallaxBackgroundConfig";
import { createParallaxBackground } from "./createParallaxBackground";

/**
 * Builds the parallax background styles for the current theme mode.
 *
 * @param config - Background image and tuning options, without the dark-mode flag, which comes from the MUI theme
 * @returns Style object to spread onto the section
 */
export const useParallaxBackground = (
  config: Omit<ParallaxBackgroundConfig, "isDark">
): string => {
  const theme = useTheme();

  return useMemo(
    () =>
      createParallaxBackground({
        primaryColor: config.primaryColor,
        skylinePath: config.skylinePath,
        bannerImage: config.bannerImage,
        isDark: theme.palette.mode === "dark",
      }),
    [config.primaryColor, config.skylinePath, config.bannerImage, theme.palette.mode]
  );
};
