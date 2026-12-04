import GitHubIcon from "@mui/icons-material/GitHub";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGitlab, faReddit, faThreads } from "@fortawesome/free-brands-svg-icons";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";
import ArticleIcon from "@mui/icons-material/Article";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import BlueskyIcon from "../../../../assets/logos/Bluesky_Logo.svg";
import NpmLogo from "../../../../assets/logos/Npm-logo.svg.png";
import DevpostLogo from "../../../../assets/logos/devpost_logo_icon_169279.svg";
import BuyMeACoffeeLogo from "../../../../assets/logos/buymeacoffee_logo.svg";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { styled } from "@mui/material/styles";
import React from "react";
import { iconSizeRem } from "./iconSizeRem";
import { getBrandColor } from "../../../../data/socialBrandColors";

/**
 * Styled raster/vector image element for imported brand assets
 * Ensures consistent sizing and rendering quality
 */
const ImgIcon = styled("img")<{ $size?: string }>(
  ({ $size = "clamp(1.75rem, 5.5vw, 2.5rem)" }) => ({
    width: $size,
    height: $size,
    display: "block",
    objectFit: "contain",
    aspectRatio: "1 / 1",
    userSelect: "none",
    imageRendering: "-webkit-optimize-contrast",
  })
);

/**
 * Icon configuration mapping for social media platforms
 * Maps platform keys to their rendering function
 */
interface IconConfig {
  [key: string]: (
    brandColor: string,
    size: string,
    label: string
  ) => React.ReactNode;
}

/**
 * Icon configuration object
 * Each key corresponds to a social platform and returns the appropriate icon component
 */
export const iconConfigs: IconConfig = {
  github: (color) => (
    <GitHubIcon style={{ fontSize: iconSizeRem, color }} />
  ),
  gitlab: (color) => (
    <FontAwesomeIcon
      icon={faGitlab}
      style={{ fontSize: iconSizeRem, color }}
    />
  ),
  email: (color) => (
    <MailOutlineIcon style={{ fontSize: iconSizeRem, color }} />
  ),
  resume: (color) => (
    <ArticleIcon style={{ fontSize: iconSizeRem, color }} />
  ),
  linkedin: (color) => (
    <LinkedInIcon style={{ fontSize: iconSizeRem, color }} />
  ),
  x: (color) => <XIcon style={{ fontSize: iconSizeRem, color }} />,
  reddit: (color) => (
    <FontAwesomeIcon
      icon={faReddit}
      style={{ fontSize: iconSizeRem, color }}
    />
  ),
  threads: (color) => (
    <FontAwesomeIcon
      icon={faThreads}
      style={{ fontSize: "2.25rem", color, verticalAlign: "middle" }}
    />
  ),
  bluesky: (_, __, label) => <ImgIcon src={BlueskyIcon} alt={label} />,
  npm: (_, __, label) => <ImgIcon src={NpmLogo} alt={label} />,
  devpost: (_, __, label) => <ImgIcon src={DevpostLogo} alt={label} />,
  buymeacoffee: (color, _, label) => (
    <ImgIcon
      src={BuyMeACoffeeLogo}
      alt={label}
      // The logo is brand yellow, which vanishes on the light page. Where the mode's colour is not
      // the brand yellow (light mode), give the artwork a thin dark outline instead of recolouring it.
      style={
        color === getBrandColor("buymeacoffee", "dark")
          ? undefined
          : { filter: `drop-shadow(0 0 1px ${color}) drop-shadow(0 0 1px ${color})` }
      }
    />
  ),
  calendly: (color) => (
    <CalendarMonthIcon style={{ fontSize: iconSizeRem, color }} />
  ),
};
