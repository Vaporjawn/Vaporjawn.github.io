import React from "react";
import { getBrandColor, SocialBrandKey } from "../../../../data/socialBrandColors";
import { iconConfigs } from "./iconConfigs";
import { iconSizeRem } from "./iconSizeRem";

/**
 * Renders the appropriate icon for a given social media platform
 *
 * @param key - Social platform key (e.g., "github", "linkedin")
 * @param label - Accessible label for the icon
 * @param mode - Current theme mode ("light" or "dark")
 * @returns React node containing the icon, or null if key not found
 */
export const renderSocialIcon = (
  key: string,
  label: string,
  mode: "light" | "dark"
): React.ReactNode => {
  const iconRenderer = iconConfigs[key];

  if (!iconRenderer) {
    console.warn(`No icon configuration found for key: ${key}`);
    return null;
  }

  const brandColor = getBrandColor(key as SocialBrandKey, mode, false);
  return iconRenderer(brandColor ?? "currentColor", iconSizeRem, label);
};
