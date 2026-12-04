import { Project } from "../../category/types/ProjectCategory";
import { projectsData } from "./projectsData";

export const getProjectsByDifficulty = (difficulty: string): Project[] => {
  return projectsData.filter((project) => project.difficulty === difficulty);
};
