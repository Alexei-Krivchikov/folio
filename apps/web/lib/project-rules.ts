import type { ProjectLinks, ProjectType } from "./project-schema";

export type ProjectLink = { label: string; url: string };

type ProjectMeta = {
  type: ProjectType;
  year: string;
  employer?: string;
};

export const projectTypeLabel: Record<ProjectType, string> = {
  commercial: "Commercial",
  personal: "Personal",
};

export function sortProjects<T extends { order: number }>(projects: readonly T[]): T[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function findNextProject<T extends { slug: string; order: number }>(
  projects: readonly T[],
  slug: string,
): T | undefined {
  const ordered = sortProjects(projects);
  const index = ordered.findIndex((project) => project.slug === slug);
  if (index === -1 || ordered.length < 2) return undefined;
  return ordered[(index + 1) % ordered.length];
}

export function formatProjectNumber(order: number): string {
  return `[${String(order).padStart(2, "0")}]`;
}

export function getProjectLinks(project: { links: ProjectLinks }): ProjectLink[] {
  const github = (project.links.github ?? []).map((repo) => ({
    label: `GitHub — ${repo.label}`,
    url: repo.url,
  }));
  return project.links.website ? [{ label: "Website", url: project.links.website }, ...github] : github;
}

export function formatProjectMeta(project: ProjectMeta): string {
  const type = projectTypeLabel[project.type];
  return [project.employer ? `${type} · ${project.employer}` : type, project.year].join(" · ");
}

export function formatProjectCardMeta(project: Pick<ProjectMeta, "employer" | "year">): string {
  return [project.employer, project.year].filter(Boolean).join(" · ");
}
