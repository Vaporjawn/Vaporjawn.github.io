import { PortfolioData, PortfolioContext } from "../../contexts/PortfolioContext";
import { useContext } from "react";

/**
 * Reads the static portfolio data from `PortfolioContext`.
 *
 * @returns The whole portfolio data object
 * @throws {Error} When used outside `PortfolioProvider`
 */
export const usePortfolio = (): PortfolioData => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
};
