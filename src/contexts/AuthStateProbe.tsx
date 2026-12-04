import { useAdminAuth } from "./AdminAuthContext";

/**
 * Test component that prints whether the admin is currently authenticated.
 */
export const AuthStateProbe = () => {
  const { isAuthenticated } = useAdminAuth();
  return <div>{isAuthenticated ? "signed-in" : "signed-out"}</div>;
};
