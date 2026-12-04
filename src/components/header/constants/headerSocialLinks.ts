import { GitHub, LinkedIn } from "@mui/icons-material";
import type { SvgIconComponent } from "@mui/icons-material";

/** Keys of the entries in src/data/socialLinks.ts that the header shows, with their icons. */
export const HEADER_SOCIAL_LINKS: readonly {
  readonly key: string;
  readonly Icon: SvgIconComponent;
}[] = [
  { key: "github", Icon: GitHub },
  { key: "linkedin", Icon: LinkedIn },
];
