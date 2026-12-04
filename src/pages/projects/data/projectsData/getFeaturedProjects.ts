import { Project } from "../../category/types/ProjectCategory";
import { projectsData } from "./projectsData";

export const getFeaturedProjects = (): Project[] => {
  return projectsData.filter((project) => project.priority === "High");
};
