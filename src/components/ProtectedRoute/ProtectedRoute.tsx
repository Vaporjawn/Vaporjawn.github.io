/**
 * Protected Route Component
 * Wrapper component that requires authentication before rendering children
 * @module components/ProtectedRoute
 */

import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAdminAuth } from "../../contexts/AdminAuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Protected Route wrapper component
 * Redirects to login page if user is not authenticated
 *
 * @param children - Components to render if authenticated
 * @returns Protected content or redirect to login
 *
 * @example
 * <Route path="/admin" element={
 *   <ProtectedRoute>
 *     <AdminDashboard />
 *   </ProtectedRoute>
 * } />
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAdminAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login, preserving intended destination
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
