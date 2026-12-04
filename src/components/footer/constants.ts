/**
 * Footer Constants
 * Static data for footer navigation, services, and legal links
 * @module components/footer/constants
 */

import type { SvgIconComponent } from "@mui/icons-material";
import ApiIcon from "@mui/icons-material/Api";
import ArticleIcon from "@mui/icons-material/Article";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import CloudIcon from "@mui/icons-material/Cloud";
import CodeIcon from "@mui/icons-material/Code";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import DataObjectIcon from "@mui/icons-material/DataObject";
import ContactSupportOutlinedIcon from "@mui/icons-material/ContactSupportOutlined";
import DescriptionIcon from "@mui/icons-material/Description";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import HandymanIcon from "@mui/icons-material/Handyman";
import HomeIcon from "@mui/icons-material/Home";
import InsightsIcon from "@mui/icons-material/Insights";
import LanguageIcon from "@mui/icons-material/Language";
import PaletteIcon from "@mui/icons-material/Palette";
import PrivacyTipOutlinedIcon from "@mui/icons-material/PrivacyTipOutlined";
import PersonIcon from "@mui/icons-material/Person";
import PsychologyIcon from "@mui/icons-material/Psychology";
import WorkIcon from "@mui/icons-material/Work";
import type { SocialLinkGroup } from "../../data/socialLinks";

/** Contact address used when the portfolio data has none. */
export const DEFAULT_EMAIL = "victor.williams.dev@gmail.com";

/** Name used in the copyright line when the portfolio data has none. */
export const DEFAULT_NAME = "Victor Williams";

/** Bio shown in the footer when the portfolio data has none. */
export const DEFAULT_BIO =
  "Technology leader and full-stack engineer with a track record of scaling engineering teams and shipping enterprise-grade products.";

/**
 * Navigation link configuration
 */
export interface NavLink {
  /** Display label for the link */
  label: string;
  /** Route path */
  path: string;
  /** Icon shown before the label, when the link has one */
  icon?: SvgIconComponent;
}

/**
 * Quick navigation links displayed in footer
 * Links to main sections of the application
 */
export const quickLinks: NavLink[] = [
  { label: "Home", path: "/", icon: HomeIcon },
  { label: "About", path: "/about", icon: PersonIcon },
  { label: "Projects", path: "/projects", icon: WorkIcon },
  { label: "Blog", path: "/blog", icon: ArticleIcon },
  { label: "Services", path: "/services", icon: HandymanIcon },
  { label: "Contact", path: "/contact", icon: ContactMailIcon },
  { label: "Resume", path: "/resume", icon: DescriptionIcon },
  { label: "Activity", path: "/activity", icon: InsightsIcon },
];

/**
 * Service offerings displayed in footer
 * Each entry links to the package card on /services that covers it
 */
export const services: NavLink[] = [
  { label: "Web Development", path: "/services#development", icon: LanguageIcon },
  { label: "React Development", path: "/services#development", icon: CodeIcon },
  { label: "TypeScript Solutions", path: "/services#development", icon: DataObjectIcon },
  { label: "Cloud Solutions", path: "/services#development", icon: CloudIcon },
  { label: "API Development", path: "/services#development", icon: ApiIcon },
  { label: "Technical Consulting", path: "/services#consultation", icon: PsychologyIcon },
  { label: "UI/UX Design", path: "/services#development", icon: PaletteIcon },
  { label: "Portfolio Development", path: "/services#development", icon: BusinessCenterIcon },
];

/**
 * Order and headings of the clusters the footer's social icons are shown in
 */
export const socialGroups: { group: SocialLinkGroup; label: string }[] = [
  { group: "code", label: "Code" },
  { group: "social", label: "Social" },
  { group: "connect", label: "Connect" },
];

/**
 * Legal and informational links displayed in footer
 * Links to policies and frequently asked questions
 */
export const legalLinks: NavLink[] = [
  { label: "FAQs", path: "/contact#faq", icon: ContactSupportOutlinedIcon },
  { label: "Privacy Policy", path: "/privacy", icon: PrivacyTipOutlinedIcon },
  { label: "Terms of Service", path: "/terms", icon: GavelOutlinedIcon },
];
