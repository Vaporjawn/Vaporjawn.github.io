import type { ReactNode } from "react";
import { Box, Button, Typography, useTheme } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

/** One call-to-action button on an error page. */
export interface ErrorPageAction {
  label: string;
  /** Client-side route, rendered as a router link. */
  to?: string;
  /** Full page navigation, used where the router may be unusable. */
  href?: string;
  onClick?: () => void;
  variant?: "contained" | "outlined";
}

/** Props for {@link ErrorPageLayout}. */
export interface ErrorPageLayoutProps {
  /** Large status label, for example "404". Omit for non-HTTP errors. */
  code?: number | string;
  title: string;
  description: string;
  icon?: ReactNode;
  actions: ErrorPageAction[];
  /** Extra text, such as a development-only error message. */
  children?: ReactNode;
}

/**
 * Shared full-page layout for every error page: icon, status code, heading,
 * description and action buttons. Must render inside the MUI ThemeProvider.
 *
 * @param props - Layout content and actions.
 * @returns The error page markup.
 */
export const ErrorPageLayout = ({
  code,
  title,
  description,
  icon,
  actions,
  children,
}: ErrorPageLayoutProps) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: { xs: "calc(100vh - 80px)", md: "calc(100vh - 100px)" },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: theme.palette.vaporwave.gradient.primary,
        color: theme.palette.common.white,
        textAlign: "center",
        gap: 2,
        px: 3,
        py: 6,
      }}
    >
      {icon}
      {code !== undefined && (
        <Typography
          variant="h1"
          component="p"
          aria-hidden
          sx={{ fontWeight: 800, fontSize: { xs: "4rem", md: "6rem" } }}
        >
          {code}
        </Typography>
      )}
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      <Typography variant="body1" sx={{ maxWidth: 520 }}>
        {description}
      </Typography>
      {children}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 2,
          mt: 2,
        }}
      >
        {actions.map((action) => {
          const linkProps = action.to
            ? { component: RouterLink, to: action.to }
            : action.href
              ? { href: action.href }
              : {};
          return (
            <Button
              key={action.label}
              variant={action.variant ?? "contained"}
              color="inherit"
              onClick={action.onClick}
              sx={
                (action.variant ?? "contained") === "contained"
                  ? {
                      background: theme.palette.common.white,
                      color: theme.palette.vaporwave.purple,
                      "&:hover": { background: "rgba(255,255,255,0.85)" },
                    }
                  : {
                      background: "transparent",
                      color: theme.palette.common.white,
                      borderColor: theme.palette.common.white,
                      "&:hover": { background: "rgba(255,255,255,0.15)" },
                    }
              }
              {...linkProps}
            >
              {action.label}
            </Button>
          );
        })}
      </Box>
    </Box>
  );
};
