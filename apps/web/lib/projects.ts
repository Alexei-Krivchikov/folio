import { allProjects, type Project } from "content-collections";
import { findNextProject, sortProjects } from "./project-rules";

export type { Project };

export { deriveProjectDisplay, findFeaturedProject, type ProjectCardDisplay } from "./project-rules";

export function getProjects(): Project[] {
  return sortProjects(allProjects);
}

export function getProject(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  return findNextProject(allProjects, slug);
}
