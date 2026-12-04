import React, { useEffect } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  Button,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { CheckCircle, Email } from "@mui/icons-material";
import SEO from "../../components/SEO/SEO";
import { usePortfolio } from "../../hooks/usePortfolioData";
import { servicePackages, stats, workProcess } from "./servicesContent";

/**
 * Services page: what Victor offers, the work process and a call to action, laid out compactly so
 * the whole offer reads in about two screens.
 */
const ServicesPage: React.FC = () => {
  const theme = useTheme();
  const portfolioData = usePortfolio();
  const { hash } = useLocation();
  const email = portfolioData?.personalInfo.email ?? "";
  const accentGradient = `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`;

  // Footer service links point at a package card (for example /services#development), and
  // React Router does not scroll to hashes on its own, so scroll once the cards are in the DOM.
  useEffect(() => {
    if (!hash) return undefined;
    const timer = setTimeout(() => {
      const element = document.getElementById(hash.slice(1));
      if (!element) return;
      const headerOffset = 110;
      window.scrollTo({
        top:
          element.getBoundingClientRect().top + window.scrollY - headerOffset,
        behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")
          .matches
          ? "auto"
          : "smooth",
      });
    }, 100);
    return () => clearTimeout(timer);
  }, [hash]);

  /**
   * Builds a `mailto:` link to Victor with a prefilled subject.
   *
   * @param subject - The email subject line
   * @returns The `mailto:` URL
   */
  const mailtoLink = (subject: string) =>
    `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  const sectionHeadingSx = {
    fontSize: { xs: "1.35rem", md: "1.6rem" },
    fontWeight: 700,
    lineHeight: 1.2,
  } as const;

  return (
    <>
      <SEO
        title="Web Development Services | Victor Williams"
        description="Professional web development services from concept to deployment. Full-stack development, technical consulting, and project leadership with modern technologies."
        keywords="Web Development, React, TypeScript, Full Stack, Technical Consulting, Project Management, Custom Applications"
        url="https://vaporjawn.dev/services"
      />

      <Container maxWidth="lg" sx={{ py: { xs: 2, md: 3 } }}>
        {/* Hero: title, one-line pitch and the headline figures */}
        <Box
          sx={{
            mb: 3,
            borderRadius: 3,
            px: { xs: 2.5, md: 4 },
            py: { xs: 2.5, md: 3 },
            textAlign: "center",
            border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.14)}, ${alpha(theme.palette.secondary.main, 0.1)})`,
          }}
        >
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontSize: { xs: "1.9rem", md: "2.6rem" },
              fontWeight: 800,
              letterSpacing: "-0.5px",
              lineHeight: 1.1,
              mb: 1,
              background: accentGradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Web Development Services
          </Typography>
          <Typography
            variant="body1"
            sx={{
              maxWidth: 640,
              mx: "auto",
              mb: 2,
              color: theme.palette.text.secondary,
              fontSize: { xs: "0.95rem", md: "1.05rem" },
            }}
          >
            From concept to deployment, I deliver high-quality web solutions
            that drive results and exceed expectations.
          </Typography>
          <Box
            component="ul"
            aria-label="Highlights"
            sx={{
              listStyle: "none",
              m: 0,
              p: 0,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: { xs: 1, md: 1.5 },
            }}
          >
            {stats.map((stat) => (
              <Box
                component="li"
                key={stat.label}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 99,
                  fontSize: "0.875rem",
                  bgcolor: alpha(theme.palette.background.paper, 0.6),
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                  "& svg": { color: theme.palette.primary.main },
                }}
              >
                {stat.icon}
                <Box component="span" sx={{ fontWeight: 800 }}>
                  {stat.value}
                </Box>
                <Box
                  component="span"
                  sx={{ color: theme.palette.text.secondary }}
                >
                  {stat.label}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* How I work: four steps in one row */}
        <Box component="section" sx={{ mb: 3 }}>
          <Typography
            variant="h2"
            component="h2"
            sx={{ ...sectionHeadingSx, mb: 1.5 }}
          >
            How I Work
          </Typography>
          <Grid container spacing={1.5}>
            {workProcess.map((step) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={step.label}>
                <Card
                  variant="outlined"
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: 1,
                    px: 2,
                    py: 1.75,
                    borderRadius: 2,
                  }}
                >
                  <Box
                    aria-hidden
                    sx={{
                      flexShrink: 0,
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: accentGradient,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                    }}
                  >
                    {step.icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="subtitle1"
                      component="h3"
                      sx={{ fontWeight: 700, lineHeight: 1.2 }}
                    >
                      {step.label}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: theme.palette.text.secondary }}
                    >
                      {step.description}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Packages */}
        <Box component="section" sx={{ mb: 3 }}>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              columnGap: 2,
              mb: 1.5,
            }}
          >
            <Typography variant="h2" component="h2" sx={sectionHeadingSx}>
              Simple, Transparent Pricing
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.secondary }}
            >
              Pick the package that fits. No hidden fees.
            </Typography>
          </Box>
          <Grid container spacing={1.5}>
            {servicePackages.map((pkg) => {
              const color = theme.palette[pkg.accent].main;
              return (
                <Grid size={{ xs: 12, md: 4 }} key={pkg.id}>
                  <Card
                    id={pkg.id}
                    variant="outlined"
                    sx={{
                      position: "relative",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      p: 2,
                      borderRadius: 2,
                      borderColor: pkg.recommended
                        ? theme.palette.primary.main
                        : undefined,
                      borderWidth: pkg.recommended ? 2 : 1,
                      transition: "box-shadow 0.2s ease",
                      "&:hover": {
                        boxShadow: `0 6px 24px ${alpha(color, 0.25)}`,
                      },
                    }}
                  >
                    {pkg.recommended && (
                      <Chip
                        label="Recommended"
                        size="small"
                        sx={{
                          position: "absolute",
                          top: 10,
                          right: 10,
                          background: accentGradient,
                          color: "white",
                          fontWeight: 600,
                        }}
                      />
                    )}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.25,
                        mb: 1,
                        pr: pkg.recommended ? 12 : 0,
                      }}
                    >
                      <Box
                        aria-hidden
                        sx={{
                          flexShrink: 0,
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          background: `linear-gradient(45deg, ${color}, ${theme.palette.secondary.main})`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                        }}
                      >
                        {pkg.icon}
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          variant="h6"
                          component="h3"
                          sx={{ fontWeight: 700, lineHeight: 1.2 }}
                        >
                          {pkg.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ fontWeight: 600, color }}
                        >
                          {pkg.price}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{ color: theme.palette.text.secondary }}
                    >
                      {pkg.subtitle}
                    </Typography>
                    <List dense disablePadding sx={{ my: 1, flexGrow: 1 }}>
                      {pkg.features.map((feature) => (
                        <ListItem
                          key={feature}
                          disableGutters
                          sx={{ py: 0.125 }}
                        >
                          <ListItemIcon sx={{ minWidth: 26 }}>
                            <CheckCircle sx={{ color, fontSize: 16 }} />
                          </ListItemIcon>
                          <ListItemText
                            primary={feature}
                            slotProps={{
                              primary: {
                                sx: {
                                  fontSize: "0.85rem",
                                  color: theme.palette.text.secondary,
                                },
                              },
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                    <Button
                      variant="contained"
                      fullWidth
                      size="small"
                      href={mailtoLink(`Interested in ${pkg.title} Package`)}
                      sx={{
                        background: `linear-gradient(45deg, ${color}, ${theme.palette.secondary.main})`,
                        borderRadius: 2,
                        py: 0.75,
                        fontWeight: 600,
                        textTransform: "none",
                      }}
                    >
                      Get Started
                    </Button>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        {/* Call to action: one row */}
        <Box
          component="section"
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "stretch", md: "center" },
            justifyContent: "space-between",
            gap: 2,
            px: { xs: 2.5, md: 4 },
            py: { xs: 2.5, md: 3 },
            borderRadius: 3,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.12)}, ${alpha(theme.palette.secondary.main, 0.1)})`,
          }}
        >
          <Box>
            <Typography
              variant="h2"
              component="h2"
              sx={{ ...sectionHeadingSx, mb: 0.5 }}
            >
              Let's Build Something Amazing
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.secondary }}
            >
              Tell me about your project and we'll take it from idea to launch.
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 1.5,
              flexShrink: 0,
            }}
          >
            <Button
              variant="contained"
              startIcon={<Email />}
              href={mailtoLink("New Project Inquiry")}
              sx={{
                background: accentGradient,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: "none",
                whiteSpace: "nowrap",
              }}
            >
              Start Your Project
            </Button>
            <Button
              variant="outlined"
              component={RouterLink}
              to="/projects"
              sx={{
                color: theme.palette.vaporwave.cyanText,
                borderColor: theme.palette.vaporwave.cyanText,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: "none",
                borderWidth: 2,
                whiteSpace: "nowrap",
                "&:hover": { borderWidth: 2 },
              }}
            >
              View Portfolio
            </Button>
          </Box>
        </Box>
      </Container>
    </>
  );
};

export default ServicesPage;
