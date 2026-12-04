import { useState } from "react";
import { Check } from "@mui/icons-material";
import {
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import type { ThemePreference } from "../../../../hooks/useThemeMode";
import { THEME_MODE_OPTIONS } from "../../constants/themeModeOptions";

/**
 * Icon button that opens a menu to choose System, Light or Dark, with the current choice checked.
 *
 * @param args - The current preference and the function that saves a new one
 */
const ThemeModeMenu = (args: {
  preference: ThemePreference;
  onChange: (next: ThemePreference) => void;
}) => {
  const { preference, onChange } = args;
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const current =
    THEME_MODE_OPTIONS.find((option) => option.value === preference) ??
    THEME_MODE_OPTIONS[0];
  const label = `Theme: ${current.label}`;

  return (
    <>
      <Tooltip title={label} arrow>
        <IconButton
          onClick={(event) => setAnchor(event.currentTarget)}
          aria-label={label}
          aria-haspopup="menu"
          aria-expanded={anchor ? "true" : undefined}
          aria-controls={anchor ? "theme-mode-menu" : undefined}
          sx={{
            width: 44,
            height: 44,
            color: "#fff",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 2,
            transition: "background 0.2s ease",
            "&:hover": { background: "rgba(255,255,255,0.2)" },
            "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 2 },
          }}
        >
          <current.Icon />
        </IconButton>
      </Tooltip>
      <Menu
        id="theme-mode-menu"
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
      >
        {THEME_MODE_OPTIONS.map((option) => (
          <MenuItem
            key={option.value}
            role="menuitemradio"
            aria-checked={option.value === preference}
            selected={option.value === preference}
            onClick={() => {
              onChange(option.value);
              setAnchor(null);
            }}
          >
            <ListItemIcon>
              <option.Icon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{option.label}</ListItemText>
            {option.value === preference && (
              <Check fontSize="small" sx={{ ml: 2 }} />
            )}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default ThemeModeMenu;
