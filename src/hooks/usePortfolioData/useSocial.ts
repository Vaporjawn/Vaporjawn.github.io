import { usePortfolio } from "./usePortfolio";

/**
 * Returns the `social` links from the portfolio data.
 */
export const useSocial = () => {
  const { social } = usePortfolio();
  return {
    social,
    primarySocial: social.filter((link) => link.primary),
  };
};
