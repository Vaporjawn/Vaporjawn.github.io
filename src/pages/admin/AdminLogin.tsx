/**
 * Admin Login Page
 * Password authentication entry point for admin dashboard
 * @module pages/admin/AdminLogin
 */

import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff, Lock } from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../contexts/AdminAuthContext";
import SEO from "../../components/SEO/SEO";
import { useTheme } from "@mui/material/styles";

/**
 * Admin sign-in page with a password form that redirects to the dashboard on success.
 */
const AdminLogin: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, login } = useAdminAuth();

  // Return to the admin page the visitor originally asked for (set by
  // ProtectedRoute). Only same-app /admin paths are honoured so the state can
  // never be used as an open redirect.
  const fromPath = (location.state as { from?: { pathname?: string } } | null)
    ?.from?.pathname;
  const redirectTo =
    fromPath && fromPath.startsWith("/admin") && fromPath !== "/admin/login"
      ? fromPath
      : "/admin";

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  /**
   * Checks the entered password and shows an error or redirects.
   *
   * @param e - The form submit event
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!password.trim()) {
      setError("Please enter a password");
      return;
    }

    setLoading(true);

    try {
      const success = await login(password);

      if (success) {
        // Redirect to the originally requested admin page
        navigate(redirectTo, { replace: true });
      } else {
        setError("Invalid password. Please try again.");
        setPassword("");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Admin Login | Victor Williams"
        description="Admin dashboard login"
        url="https://vaporjawn.dev/admin/login"
        noindex={true}
      />

      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Box
          sx={{
            minHeight: "70vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 4,
              borderRadius: 2,
              background: theme.palette.mode === "dark"
                ? "linear-gradient(135deg, rgba(26, 35, 126, 0.2) 0%, rgba(123, 31, 162, 0.2) 100%)"
                : "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)",
            }}
          >
            {/* Header */}
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Lock
                sx={{
                  fontSize: 48,
                  color: theme.palette.primary.main,
                  mb: 2,
                }}
              />
              <Typography variant="h4" component="h1" gutterBottom sx={{
                fontWeight: "bold"
              }}>
                Admin Access
              </Typography>
              <Typography variant="body2" sx={{
                color: "text.secondary"
              }}>
                Enter your password to access the admin dashboard
              </Typography>
            </Box>

            {/* Error Alert */}
            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {/* Login Form */}
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                type={showPassword ? "text" : "password"}
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                autoFocus
                autoComplete="current-password"
                sx={{ mb: 3 }}
                slotProps={{ input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        disabled={loading}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                } }}
              />

              <Button
                fullWidth
                type="submit"
                variant="contained"
                size="large"
                disabled={loading || !password.trim()}
                sx={{
                  py: 1.5,
                  textTransform: "none",
                  fontSize: "1rem",
                  fontWeight: 600,
                }}
              >
                {loading ? (
                  <>
                    <CircularProgress size={20} sx={{ mr: 1 }} />
                    Verifying...
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </Box>

            {/* Footer */}
            <Box sx={{ mt: 4, textAlign: "center" }}>
              <Typography variant="caption" sx={{
                color: "text.secondary"
              }}>
                Protected by secure session authentication
              </Typography>
            </Box>
          </Paper>
        </Box>
      </Container>
    </>
  );
};

export default AdminLogin;
