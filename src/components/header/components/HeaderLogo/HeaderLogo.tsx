import { lighten, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import HomePath from "../../../../routes/homePath";
import { ROOMY_QUERY } from "../../constants/headerLayout";

/**
 * The site name as a gradient-text link to the home page.
 */
const HeaderLogo = () => (
  <Typography
    component={RouterLink}
    to={HomePath}
    variant="h5"
    sx={(theme) => ({
      mr: { lg: 3 },
      [ROOMY_QUERY]: { mr: 4 },
      flexGrow: { xs: 1, lg: 0 },
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      minHeight: 44,
      // The gradient ends on a lightened pink: the plain pink end disappeared into the pink end of the header.
      background: `linear-gradient(45deg, ${theme.palette.vaporwave.green}, ${theme.palette.vaporwave.blueGreen}, ${lighten(theme.palette.vaporwave.pink, 0.65)})`,
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      fontWeight: "bold",
      fontSize: { xs: "1.3rem", sm: "1.5rem", lg: "1.8rem", xl: "2rem" },
      textShadow: `0 0 20px ${theme.palette.vaporwave.blueGreen}50`,
      transition: "filter 0.2s ease",
      "&:hover": { filter: "brightness(1.2)" },
      "&:focus-visible": {
        outline: "2px solid #fff",
        outlineOffset: 4,
        borderRadius: 1,
      },
    })}
  >
    Vaporjawn
  </Typography>
);

export default HeaderLogo;
