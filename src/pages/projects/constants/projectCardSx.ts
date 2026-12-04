import { alpha } from "@mui/material/styles";
import type { SxProps, Theme } from "@mui/material/styles";

/**
 * Surface for every project card. Plain cards are flat with a hairline border and take a purple
 * border and soft glow on hover. Featured cards (`data-featured="true"`) get a purple-to-pink
 * gradient border drawn with two backgrounds (padding-box and border-box), which works in Safari.
 * The `--project-accent` CSS variable (set per card from its language colour) draws a top stripe.
 */
export const PROJECT_CARD_SX: SxProps<Theme> = {
  position: "relative",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  overflow: "hidden",
  backgroundImage: "none",
  boxShadow: "none",
  border: "1px solid",
  borderColor: "divider",
  borderTop: "3px solid var(--project-accent, transparent)",
  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  "&:hover, &:focus-within": {
    borderColor: (theme) => theme.palette.vaporwave.purple,
    boxShadow: (theme) =>
      `0 0 0 1px ${alpha(theme.palette.vaporwave.purple, 0.5)}, 0 8px 24px ${alpha(theme.palette.vaporwave.purple, 0.28)}`,
  },
  "&[data-featured='true']": {
    border: "1px solid transparent",
    borderTop: "3px solid transparent",
    background: (theme) =>
      `linear-gradient(${theme.palette.background.paper}, ${theme.palette.background.paper}) padding-box, linear-gradient(135deg, ${theme.palette.vaporwave.purple}, ${theme.palette.vaporwave.pinkText}) border-box`,
  },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
};
