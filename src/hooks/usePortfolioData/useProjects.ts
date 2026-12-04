import { usePortfolio } from "./usePortfolio";

/**
 * Returns the `projects` list from the portfolio data.
 */
export const useProjects = () => {
  const { projects } = usePortfolio();
  return {
    projects,
    featuredProjects: projects.filter((project) => project.featured),
    getProjectById: (id: string) =>
      projects.find((project) => project.id === id),
    getProjectsByCategory: (category: string) =>
      projects.filter((project) => project.category === category),
  };
};
