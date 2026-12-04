import {
  Article as ArticleIcon,
  Build as BuildIcon,
  ContactMail as ContactMailIcon,
  Description as DescriptionIcon,
  Home as HomeIcon,
  Info as InfoIcon,
  Timeline as TimelineIcon,
  Work as WorkIcon,
} from "@mui/icons-material";
import HomePath from "../../../routes/homePath";
import type { NavItem } from "./NavItem";

/** Path of the contact page, which the header also promotes as its call to action. */
export const CONTACT_PATH = "/contact";

const HOME: NavItem = { label: "Home", path: HomePath, Icon: HomeIcon };
const ABOUT: NavItem = { label: "About", path: "/about", Icon: InfoIcon };
const SERVICES: NavItem = {
  label: "Services",
  path: "/services",
  Icon: BuildIcon,
};
const PROJECTS: NavItem = {
  label: "Projects",
  path: "/projects",
  Icon: WorkIcon,
};
const BLOG: NavItem = { label: "Blog", path: "/blog", Icon: ArticleIcon };
const RESUME: NavItem = {
  label: "Resume",
  path: "/resume",
  Icon: DescriptionIcon,
};
const ACTIVITY: NavItem = {
  label: "Activity",
  path: "/activity",
  Icon: TimelineIcon,
};
const CONTACT: NavItem = {
  label: "Contact",
  path: CONTACT_PATH,
  Icon: ContactMailIcon,
};

/** Items in the desktop bar. Contact is left out because the bar ends with a Contact button instead. */
export const DESKTOP_NAV_ITEMS: readonly NavItem[] = [
  HOME,
  ABOUT,
  SERVICES,
  PROJECTS,
  BLOG,
  RESUME,
  ACTIVITY,
];

/** The four most-used destinations, shown in the mobile bottom bar. */
export const MOBILE_BAR_ITEMS: readonly NavItem[] = [
  HOME,
  PROJECTS,
  BLOG,
  CONTACT,
];

/** Everything else, shown in the mobile "More" sheet. */
export const MOBILE_MORE_ITEMS: readonly NavItem[] = [
  ABOUT,
  SERVICES,
  RESUME,
  ACTIVITY,
];
