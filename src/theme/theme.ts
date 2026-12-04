import { createTheme, Theme } from "@mui/material/styles";
import { createThemeComponents } from "./components/createThemeComponents";
import { createThemeTypography } from "./createThemeTypography";
import {
  VaporwavePink,
  VaporwavePurple,
  VaporwaveBlue,
  VaporwaveBlueGreen,
  VaporwaveGreen,
} from "../colors";

// Extend the palette to include vaporwave
declare module "@mui/material/styles" {
  interface Palette {
    vaporwave: {
      pink: string;
      purple: string;
      blue: string;
      blueGreen: string;
      green: string;
      /** Purple for text and icons on the current surface (lightened in dark mode, 4.5:1 or better). */
      accentText: string;
      /** Pink for text on the current surface: the neon pink in dark mode, a deeper pink (4.5:1 or better) in light mode. */
      pinkText: string;
      /** Cyan-blue for text on the current surface: neon in dark mode, a deeper blue (4.5:1 or better) in light mode. */
      cyanText: string;
      /** Bright cyan for text on the current surface: neon in dark mode, a deep teal (4.5:1 or better) in light mode. */
      greenText: string;
      /** Cool gradient for clipped-text headings (green, cyan, pink in dark mode; deeper stops that each reach 3:1 in light mode). */
      textGradient: string;
      /** Warm gradient for clipped-text headings (pink to purple; the pink stop is deepened in light mode). */
      warmTextGradient: string;
      gradient: {
        primary: string;
        secondary: string;
        accent: string;
      };
    };
  }
  interface PaletteOptions {
    vaporwave?: {
      pink: string;
      purple: string;
      blue: string;
      blueGreen: string;
      green: string;
      /** Purple for text and icons on the current surface (lightened in dark mode, 4.5:1 or better). */
      accentText: string;
      /** Pink for text on the current surface: the neon pink in dark mode, a deeper pink (4.5:1 or better) in light mode. */
      pinkText: string;
      /** Cyan-blue for text on the current surface: neon in dark mode, a deeper blue (4.5:1 or better) in light mode. */
      cyanText: string;
      /** Bright cyan for text on the current surface: neon in dark mode, a deep teal (4.5:1 or better) in light mode. */
      greenText: string;
      /** Cool gradient for clipped-text headings (green, cyan, pink in dark mode; deeper stops that each reach 3:1 in light mode). */
      textGradient: string;
      /** Warm gradient for clipped-text headings (pink to purple; the pink stop is deepened in light mode). */
      warmTextGradient: string;
      gradient: {
        primary: string;
        secondary: string;
        accent: string;
      };
    };
  }
}

/**
 * Creates the MUI theme with the site's vaporwave palette and typography.
 *
 * @param mode - Light or dark
 * @returns The theme
 */
const createVaporwaveTheme = (mode: "light" | "dark"): Theme => {
  const isDark = mode === "dark";
  return createTheme({
    palette: {
      mode,
      primary: {
        main: VaporwavePurple,
        light: VaporwavePink,
        dark: VaporwaveBlue,
        contrastText: "#fff",
      },
      // White on #00b8ff is only 2.26:1 and #00b8ff on the light surfaces is about 2:1. Dark mode
      // keeps the bright cyan with dark text (8.75:1); light mode uses a deeper blue so both the
      // button label (5.86:1) and the focus ring against paper (5.86:1) pass.
      secondary: isDark
        ? {
            main: VaporwaveBlueGreen,
            light: VaporwaveGreen,
            dark: VaporwaveBlue,
            contrastText: "#0a0a0f",
          }
        : {
            main: "#0069a8",
            light: VaporwaveBlueGreen,
            dark: "#004d7a",
            contrastText: "#fff",
          },
      // Status colours, each main/contrastText pair at 4.5:1 or better (checked in theme.test.ts).
      error: isDark
        ? { main: "#ff6b8a", contrastText: "#0a0a0f" }
        : { main: "#c62828", contrastText: "#fff" },
      warning: isDark
        ? { main: "#ffb74d", contrastText: "#0a0a0f" }
        : { main: "#8f5200", contrastText: "#fff" },
      success: isDark
        ? { main: "#4ade80", contrastText: "#0a0a0f" }
        : { main: "#1b7a43", contrastText: "#fff" },
      info: isDark
        ? { main: "#4cc9f0", contrastText: "#0a0a0f" }
        : { main: "#0b6fa8", contrastText: "#fff" },
      background: {
        default: isDark ? "#0a0a0f" : "#f5f5f5",
        paper: isDark ? "#1a1a2e" : "#fff",
      },
      text: {
        primary: isDark ? "#fff" : "#1a1a2e",
        secondary: isDark ? "rgba(255,255,255,0.7)" : "rgba(26,26,46,0.7)",
      },
      divider: isDark ? "rgba(255,255,255,0.12)" : "rgba(26,26,46,0.12)",
      vaporwave: {
        pink: VaporwavePink,
        purple: VaporwavePurple,
        blue: VaporwaveBlue,
        blueGreen: VaporwaveBlueGreen,
        green: VaporwaveGreen,
        // #9600FF is 3.5:1 on the dark page and 3.0:1 on dark paper, so text uses a lightened purple there.
        accentText: isDark ? "#ca7fff" : VaporwavePurple, // #ca7fff = purple lightened 50%
        // Light mode swaps the neon text colours for deeper ones; every value reaches 4.5:1 on both
        // #f5f5f5 and #fff (checked in theme.test.ts).
        pinkText: isDark ? VaporwavePink : "#b3007f",
        cyanText: isDark ? VaporwaveBlueGreen : "#0069a8",
        greenText: isDark ? VaporwaveGreen : "#006a85",
        textGradient: isDark
          ? `linear-gradient(45deg, ${VaporwaveGreen}, ${VaporwaveBlueGreen}, ${VaporwavePink})`
          : `linear-gradient(45deg, #0069a8, ${VaporwavePurple}, #b3007f)`,
        warmTextGradient: isDark
          ? `linear-gradient(45deg, ${VaporwavePink}, ${VaporwavePurple})`
          : `linear-gradient(45deg, #b3007f, ${VaporwavePurple})`,
        gradient: {
          primary: `linear-gradient(135deg, ${VaporwaveBlue}, ${VaporwavePurple}, ${VaporwavePink})`,
          secondary: `linear-gradient(45deg, ${VaporwaveGreen}, ${VaporwaveBlueGreen})`,
          accent: `linear-gradient(90deg, ${VaporwavePink}, ${VaporwaveBlueGreen})`,
        },
      },
    },
    typography: createThemeTypography(),
    shape: {
      borderRadius: 12,
    },
    spacing: 8,
    breakpoints: {
      values: {
        xs: 0,
        sm: 640,
        md: 768,
        lg: 1024,
        xl: 1280,
      },
    },
    components: createThemeComponents(isDark),
  });
};

export { createVaporwaveTheme };
export default createVaporwaveTheme;
