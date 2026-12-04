import { Box, CircularProgress } from "@mui/material";

/**
 * Shared Suspense fallback spinner — defined at module scope so React does not
 * create a new component type on every render of AppRouter.
 */
export const LoadingSpinner = () => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "50vh"
    }}>
    <CircularProgress />
  </Box>
);
