import { Project, ProjectCategory } from "../../category/types/ProjectCategory";
import { projectsData } from "./projectsData";

export const getProjectsByCategory = (categories: string[]): Project[] => {
  if (categories.length === 0) return projectsData;

  return projectsData.filter((project) =>
    categories.some((category) => project.categories.includes(category as ProjectCategory))
  );
};
