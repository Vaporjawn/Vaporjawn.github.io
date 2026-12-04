import { useLocation } from "react-router-dom";

/**
 * Test component standing in for the login page: prints the path the visitor was redirected from.
 */
export const LoginRedirectProbe = () => {
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname;
  return <div>login-from:{from}</div>;
};
