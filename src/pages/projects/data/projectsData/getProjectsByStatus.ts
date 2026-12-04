import { Project } from "../../category/types/ProjectCategory";
import { projectsData } from "./projectsData";

export const getProjectsByStatus = (status: string): Project[] => {
  return projectsData.filter((project) => project.status === status);
};
