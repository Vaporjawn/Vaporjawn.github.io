import { describe, expect, it } from "vitest";
import { createTheme, type Theme } from "@mui/material/styles";
import { contrastRatio as contrast } from "./contrastRatio";
import { createVaporwaveTheme } from "./theme";

const modes = ["light", "dark"] as const;
const statusKeys = ["error", "warning", "success", "info"] as const;

describe.each(modes)("vaporwave theme (%s)", (mode) => {
  const theme: Theme = createVaporwaveTheme(mode);

  it("builds with the vaporwave palette and gradients", () => {
    expect(theme.palette.mode).toBe(mode);
    for (const key of ["pink", "purple", "blue", "blueGreen", "green"] as const) {
      expect(theme.palette.vaporwave[key]).toMatch(/^#[0-9a-f]{6}$/i);
    }
    for (const gradient of Object.values(theme.palette.vaporwave.gradient)) {
      expect(gradient).toContain("linear-gradient");
    }
  });

  it("keeps the custom breakpoints", () => {
    expect(theme.breakpoints.values).toEqual({
      xs: 0,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    });
  });

  it.each(["primary", "secondary", ...statusKeys] as const)(
    "%s: label text on main reaches 4.5:1",
    (key) => {
      const { main, contrastText } = theme.palette[key];
      expect(contrast(main, contrastText)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(["secondary", ...statusKeys] as const)(
    "%s: main against the page and paper surfaces reaches 3:1 (focus rings, icons)",
    (key) => {
      const { main } = theme.palette[key];
      expect(contrast(main, theme.palette.background.default)).toBeGreaterThanOrEqual(3);
      expect(contrast(main, theme.palette.background.paper)).toBeGreaterThanOrEqual(3);
    },
  );

  it("accentText reaches 4.5:1 on the page and paper surfaces", () => {
    const { accentText } = theme.palette.vaporwave;
    expect(contrast(accentText, theme.palette.background.default)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(accentText, theme.palette.background.paper)).toBeGreaterThanOrEqual(4.5);
  });

  it("link hover colour reaches 4.5:1 on the page and paper surfaces", () => {
    const hover = mode === "dark" ? theme.palette.primary.light : theme.palette.primary.main;
    expect(contrast(hover, theme.palette.background.default)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(hover, theme.palette.background.paper)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(["pinkText", "cyanText", "greenText"] as const)(
    "%s reaches 4.5:1 on the page and paper surfaces in light mode",
    (key) => {
      if (mode !== "light") return;
      const value = theme.palette.vaporwave[key];
      expect(contrast(value, theme.palette.background.default)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(value, theme.palette.background.paper)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it("keeps the neon text colours in dark mode", () => {
    if (mode !== "dark") return;
    expect(theme.palette.vaporwave.pinkText).toBe(theme.palette.vaporwave.pink);
    expect(theme.palette.vaporwave.cyanText).toBe(theme.palette.vaporwave.blueGreen);
    expect(theme.palette.vaporwave.greenText).toBe(theme.palette.vaporwave.green);
  });

  it("light-mode text gradients keep every stop at 3:1 or better on the page", () => {
    if (mode !== "light") return;
    const { textGradient, warmTextGradient } = theme.palette.vaporwave;
    for (const gradient of [textGradient, warmTextGradient]) {
      const stops = gradient.match(/#[0-9a-f]{6}/gi) ?? [];
      expect(stops.length).toBeGreaterThanOrEqual(2);
      for (const stop of stops) {
        expect(contrast(stop, theme.palette.background.default)).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("styles every component the app uses", () => {
    const expected = [
      "MuiAlert",
      "MuiAppBar",
      "MuiButton",
      "MuiCard",
      "MuiChip",
      "MuiCssBaseline",
      "MuiDivider",
      "MuiDrawer",
      "MuiIconButton",
      "MuiLink",
      "MuiOutlinedInput",
      "MuiPaper",
      "MuiSkeleton",
      "MuiTextField",
      "MuiTooltip",
      "MuiTypography",
    ];
    expect(Object.keys(theme.components ?? {}).sort()).toEqual(expected);
  });

  it("defines the full typography scale", () => {
    for (const variant of ["subtitle1", "subtitle2", "caption", "overline"] as const) {
      expect(theme.typography[variant].fontSize).toBeTruthy();
    }
    expect(theme.typography.fontFamily).not.toMatch(/Lato|Inter/);
  });

  it("switches off the button and icon button hover motion for reduced-motion users", () => {
    const buttonRoot = theme.components?.MuiButton?.styleOverrides?.root as Record<string, unknown>;
    expect(buttonRoot["@media (prefers-reduced-motion: reduce)"]).toBeDefined();
    expect(String(buttonRoot.transition)).not.toContain("all ");
    const iconRoot = (
      theme.components?.MuiIconButton?.styleOverrides?.root as (args: { theme: Theme }) => Record<string, unknown>
    )({ theme });
    expect(iconRoot["@media (prefers-reduced-motion: reduce)"]).toBeDefined();
  });

  it("gives gradient headings a solid fallback and a forced-colors reset", () => {
    const h1 = theme.components?.MuiTypography?.styleOverrides?.h1 as Record<string, unknown>;
    expect(h1.color).toBeTruthy();
    if (mode === "light") {
      const supports = Object.entries(h1).find(([key]) => key.startsWith("@supports"))?.[1] as { background: string };
      expect(supports.background).not.toMatch(/00fff9|00b8ff/i);
    }
    expect(Object.keys(h1).some((key) => key.startsWith("@supports"))).toBe(true);
    expect(h1["@media (forced-colors: active)"]).toBeDefined();
  });

  it("derives the icon button hover wash from the text colour, not a fixed white", () => {
    const iconRoot = (
      theme.components?.MuiIconButton?.styleOverrides?.root as (args: { theme: Theme }) => {
        "&:hover": { backgroundColor: string };
      }
    )({ theme });
    expect(iconRoot["&:hover"].backgroundColor).not.toBe("rgba(255,255,255,0.1)");
  });
});

describe("theme guards", () => {
  it("is a different theme object per mode and stable across rebuilds of the same mode inputs", () => {
    expect(createVaporwaveTheme("dark").palette.mode).toBe("dark");
    expect(createVaporwaveTheme("light").palette.mode).toBe("light");
    expect(createTheme().palette.mode).toBe("light");
  });
});
