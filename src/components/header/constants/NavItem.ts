import type { SvgIconComponent } from "@mui/icons-material";

/** One destination in the site navigation. */
export interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly Icon: SvgIconComponent;
}
