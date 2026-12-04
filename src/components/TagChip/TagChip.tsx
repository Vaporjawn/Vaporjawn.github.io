import React from "react";
import { Chip } from "@mui/material";
import type { ChipProps } from "@mui/material";
import { getTagColor, tagChipSx } from "../../utils/tagColor";

interface TagChipProps extends Omit<ChipProps, "color" | "variant"> {
  /** Text whose colour the chip uses; defaults to the chip's own label. */
  colorKey?: string;
  /** Whether the chip is an applied filter (stronger tint, thicker border, bold text). */
  pressed?: boolean;
  /** Renders the chip as a link to this address. */
  href?: string;
  /** Link target, used with `href`. */
  target?: string;
  /** Link relationship, used with `href`. */
  rel?: string;
}

/**
 * Outlined chip for a technology, language or topic. Its colour comes from the label itself
 * (`getTagColor`), so the same name looks the same in every list, filter and chart on the site.
 */
const TagChip: React.FC<TagChipProps> = ({
  label,
  colorKey,
  pressed = false,
  href,
  target,
  rel,
  sx,
  size = "small",
  ...rest
}) => {
  const color = getTagColor(colorKey ?? String(label));
  const linkProps = href ? { component: "a", href, target, rel } : {};
  return (
    <Chip
      {...rest}
      {...linkProps}
      label={label}
      size={size}
      variant="outlined"
      sx={[tagChipSx(color, pressed), ...(Array.isArray(sx) ? sx : [sx])]}
    />
  );
};

export default TagChip;
