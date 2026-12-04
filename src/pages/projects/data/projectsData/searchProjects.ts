import { Project } from "../../category/types/ProjectCategory";
import { projectsData } from "./projectsData";

export const searchProjects = (query: string): Project[] => {
  const lowercaseQuery = query.toLowerCase();
  return projectsData.filter(
    (project) =>
      project.title.toLowerCase().includes(lowercaseQuery) ||
      project.description.toLowerCase().includes(lowercaseQuery) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(lowercaseQuery)
      ) ||
      project.categories.some((cat) =>
        cat.toLowerCase().includes(lowercaseQuery)
      )
  );
};
