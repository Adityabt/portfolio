import { featuredProjects } from "./featured";
import { moreProjects } from "./more"
import type { Project } from "./types"

export type {
  AcademicLevel,
  DeploymentStatus,
  Project,
  ProjectKind,
  ProjectStatus,
} from "./types";

export const projects: Project[] = [...featuredProjects, ...moreProjects];

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}