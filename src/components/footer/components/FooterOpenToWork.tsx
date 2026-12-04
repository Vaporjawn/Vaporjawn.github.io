import React from "react";
import { Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

/**
 * Small call to action that sends visitors to the contact page.
 *
 * @returns The "Open to work" button link
 */
export const FooterOpenToWork: React.FC = () => (
  <Button
    component={RouterLink}
    to="/contact"
    variant="outlined"
    endIcon={<ArrowForwardIcon />}
    sx={{
      mt: 2,
      color: "common.white",
      borderColor: "rgba(255,255,255,0.7)",
      textTransform: "none",
      fontWeight: 600,
      "&:hover": { borderColor: "common.white", bgcolor: "rgba(255,255,255,0.12)" },
    }}
  >
    Open to work: get in touch
  </Button>
);
