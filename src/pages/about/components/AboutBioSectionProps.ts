import { PortfolioData } from "../../../contexts/PortfolioContext";

/**
 * Props interface for AboutBioSection component
 *
 * @interface AboutBioSectionProps
 */
export interface AboutBioSectionProps {
  /**
   * Portfolio data containing personal information and bio
   * @type {PortfolioData | null}
   */
  portfolioData: PortfolioData | null;
}
