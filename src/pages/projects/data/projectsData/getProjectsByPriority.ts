import { Project } from "../../category/types/ProjectCategory";
import { projectsData } from "./projectsData";

export const getProjectsByPriority = (priority: string): Project[] => {
  return projectsData.filter((project) => project.priority === priority);
};
