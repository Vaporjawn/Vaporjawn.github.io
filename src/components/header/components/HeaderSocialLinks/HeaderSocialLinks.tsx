import { Box, IconButton } from "@mui/material";
import { socialLinks } from "../../../../data/socialLinks";
import { ROOMY_QUERY } from "../../constants/headerLayout";
import { HEADER_SOCIAL_LINKS } from "../../constants/headerSocialLinks";

/**
 * GitHub and LinkedIn icon links, taken from the site's shared social links list. Shown only where the bar has room.
 */
const HeaderSocialLinks = () => (
  <Box
    sx={{
      display: "none",
      alignItems: "center",
      gap: 0.5,
      [ROOMY_QUERY]: { display: "flex" },
    }}
  >
    {HEADER_SOCIAL_LINKS.map(({ key, Icon }) => {
      const link = socialLinks.find((candidate) => candidate.key === key);
      if (!link) return null;
      return (
        <IconButton
          key={key}
          component="a"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} (opens in a new tab)`}
          sx={{
            width: 44,
            height: 44,
            color: "#fff",
            "&:hover": { background: "rgba(255,255,255,0.12)" },
          }}
        >
          <Icon />
        </IconButton>
      );
    })}
  </Box>
);

export default HeaderSocialLinks;
