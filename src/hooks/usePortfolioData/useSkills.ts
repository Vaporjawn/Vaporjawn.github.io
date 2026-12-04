import { usePortfolio } from "./usePortfolio";

/**
 * Returns the `skills` list from the portfolio data.
 */
export const useSkills = () => {
  const { skills } = usePortfolio();
  return {
    frontend: skills?.frontend || [],
    backend: skills?.backend || [],
    tools: skills?.tools || [],
    database: skills?.database || [],
    cloud: skills?.cloud || [],
    mobile: skills?.mobile || [],
    architecture: skills?.architecture || [],
    business: skills?.business || [],
    security: skills?.security || [],
    leadership: skills?.leadership || [],
    allSkills: Object.values(skills || {}).flat().filter(Boolean),
    getSkillsByCategory: (category: string) =>
      Object.values(skills || {}).flat().filter(Boolean).filter(
        (skill) => skill.category === category
      ),
  };
};
