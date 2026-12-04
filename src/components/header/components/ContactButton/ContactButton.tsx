import { Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { CONTACT_PATH } from "../../constants/navItems";

/**
 * The header's call to action: a filled button that opens the contact page.
 *
 * @param args - Whether the contact page is the current page
 */
const ContactButton = (args: { active: boolean }) => (
  <Button
    component={RouterLink}
    to={CONTACT_PATH}
    aria-current={args.active ? "page" : undefined}
    variant="contained"
    sx={{
      minHeight: 44,
      px: 2.5,
      borderRadius: 999,
      fontWeight: 700,
      background: "#fff",
      color: "primary.main",
      boxShadow: "none",
      "&:hover": { background: "rgba(255,255,255,0.88)", boxShadow: "none" },
      "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 2 },
    }}
  >
    Contact
  </Button>
);

export default ContactButton;
