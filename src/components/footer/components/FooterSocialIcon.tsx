import React from "react";
import { Link as RouterLink } from "react-router-dom";
import type { UnifiedSocialLink } from "../../../data/socialLinks";
import { getBrandColor, SocialBrandKey } from "../../../data/socialBrandColors";
import { renderSocialIcon } from "../../socials/utils/iconMapper";
import { StyledIconButton } from "../styledComponents";

/** The footer sits on a dark scrim in both themes, so icons always use the dark brand colors. */
const FOOTER_PALETTE_MODE = "dark" as const;

/** Icons whose own artwork colors are kept and only tinted on hover. */
const PRESERVED_COLOR_KEYS = ["npm", "bluesky", "devpost", "buymeacoffee"];

interface FooterSocialIconProps {
  /** The social link to render */
  link: UnifiedSocialLink;
}

/**
 * One social icon button in the footer, as a router link for internal targets or an anchor otherwise.
 *
 * @param props - The social link to render
 * @returns The icon button, or null when the platform has no icon
 */
export const FooterSocialIcon: React.FC<FooterSocialIconProps> = ({ link }) => {
  const key = link.key as SocialBrandKey;
  const brandBase = getBrandColor(key, FOOTER_PALETTE_MODE, false);
  const brandHover = getBrandColor(key, FOOTER_PALETTE_MODE, true);
  const preserve = PRESERVED_COLOR_KEYS.includes(link.key);
  const iconNode = renderSocialIcon(link.key, link.label, FOOTER_PALETTE_MODE);

  if (!iconNode) return null;

  const sharedProps = {
    "aria-label": link.label,
    title: link.label,
    $brandcolor: brandBase,
    $hovercolor: brandHover,
    $preserve: preserve,
  };

  if (link.kind === "internal") {
    // The icon button is itself the router link; nesting a button inside a link would be invalid HTML.
    const internalProps = { component: RouterLink, to: link.href };
    return (
      <StyledIconButton {...sharedProps} {...internalProps}>
        {iconNode}
      </StyledIconButton>
    );
  }

  const anchorProps = {
    component: "a" as const,
    href: link.href,
    target: link.kind === "external" ? "_blank" : undefined,
    rel: link.kind === "external" ? "noopener noreferrer" : undefined,
  };
  return (
    <StyledIconButton {...sharedProps} {...anchorProps}>
      {iconNode}
    </StyledIconButton>
  );
};
