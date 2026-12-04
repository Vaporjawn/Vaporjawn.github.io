import { Routes, Route } from "react-router-dom";
import { useMemo, Suspense, lazy } from "react";
import { createVaporwaveTheme } from "./theme/theme";
import { PortfolioProvider } from "./contexts/PortfolioContext";
import { ThemeProvider } from "@mui/material/styles";
import ErrorBoundary from "./components/errorBoundary/errorBoundary";
import CssBaseline from "@mui/material/CssBaseline";
import SkipNavigation from "./components/a11y/SkipNavigation";
import Header from "./components/header/header";
import MobileNavSpacer from "./components/header/components/MobileNavSpacer/MobileNavSpacer";
import { useThemeMode } from "./hooks/useThemeMode";
import { Box } from "@mui/material";
import HomePath from "./routes/homePath";
import Footer from "./components/footer";
import { LoadingSpinner } from "./LoadingSpinner";

// Lazy load components for better performance
const HomePage = lazy(() => import("./pages/home/homePage"));

const AboutPage = lazy(() => import("./pages/about"));

const ErrorPage = lazy(() => import("./pages/error"));

const ErrorStatusPage = lazy(() => import("./pages/error/errorStatusPage"));

const ComingSoon = lazy(() => import("./pages/comingSoon"));

const ProjectsPage = lazy(() => import("./pages/projects/projectsPage"));

const ResumePage = lazy(() => import("./pages/resume/resumePage"));

const ActivityPage = lazy(() => import("./pages/activity/activityPage"));

const ServicesPage = lazy(() => import("./pages/services/servicesPage"));

const ContactPage = lazy(() => import("./pages/contact/contactPage"));

const PrivacyPage = lazy(() => import("./pages/privacy/PrivacyPolicy"));

const TermsPage = lazy(() => import("./pages/terms/TermsOfService"));

const DevTestPage = lazy(() => import("./pages/dev-test"));

const BlogListPage = lazy(() => import("./pages/blog/BlogListPage"));

const BlogPostPage = lazy(() => import("./pages/blog/BlogPostPage"));

/**
 * Main Router Component
 */
const Router = () => {

  // The visitor's choice (system, light or dark) is saved; "system" follows the OS live
  const { preference, resolvedMode, setPreference } = useThemeMode();

  // Rebuilding the theme on every render would hand every styled component a new object.
  // The smooth mode-switch transition lives in the theme's MuiCssBaseline override.
  const theme = useMemo(
    () => createVaporwaveTheme(resolvedMode),
    [resolvedMode],
  );

  return (
    <PortfolioProvider>
        <ThemeProvider theme={theme}>
          <ErrorBoundary>
            <CssBaseline />
            <SkipNavigation />
            <Header themePreference={preference} onThemePreferenceChange={setPreference} />
            <Box
              component="main"
              id="main-content"
              tabIndex={-1}
              sx={{
                pt: "calc(var(--header-height, 80px) + 12px)", // Offset for the fixed header; the header publishes its height
                minHeight: "100vh",
                outline: "none", // Remove focus outline on main
              }}
            >
              <Suspense fallback={<LoadingSpinner />}>
                <Routes>
                  <Route path={HomePath} element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/resume" element={<ResumePage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/coming-soon" element={<ComingSoon />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/activity" element={<ActivityPage />} />
                  <Route path="/blog" element={<BlogListPage />} />
                  <Route path="/blog/:slug" element={<BlogPostPage />} />
                  {/* Development Routes */}
                  {import.meta.env.MODE === "development" && (
                    <Route path="/dev-test" element={<DevTestPage />} />
                  )}
                  <Route path="/error/:code" element={<ErrorStatusPage />} />
                  <Route path="*" element={<ErrorPage />} />
                </Routes>
              </Suspense>
            </Box>
            <Footer />
            <MobileNavSpacer />
          </ErrorBoundary>
        </ThemeProvider>
    </PortfolioProvider>
  );
};

export default Router;
