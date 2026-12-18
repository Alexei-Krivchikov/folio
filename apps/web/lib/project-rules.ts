import type { Project } from "content-collections";
import type { ProjectLinks, ProjectType } from "./project-schema";

const projectTypeLabel: Record<ProjectType, string> = {
  commercial: "Commercial",
  personal: "Personal",
};

export function sortProjects<T extends { order: number }>(projects: readonly T[]): T[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function findFeaturedProject<T extends { order: number }>(projects: readonly T[]): T | undefined {
  return sortProjects(projects)[0];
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

function getProjectLinks({ website, github }: ProjectLinks) {
  const repositories = (github ?? []).map((repo) => ({
    label: `GitHub — ${repo.label}`,
    url: repo.url,
  }));
  return website ? [{ label: "Website", url: website }, ...repositories] : repositories;
}

export function deriveProjectDisplay(
  project: Pick<
    Project,
    "slug" | "name" | "type" | "summary" | "stack" | "cover" | "order" | "employer" | "year" | "links"
  >,
) {
  const { slug, name, type, summary, stack, cover, order, employer, year, links } = project;
  const typeLabel = projectTypeLabel[type];
  const cardMeta = [employer, year].filter(Boolean).join(" · ");

  return {
    card: {
      slug,
      name,
      type,
      summary,
      stack,
      cover,
      number: `[${String(order).padStart(2, "0")}]`,
      typeLabel,
      meta: cardMeta,
    },
    caseStudy: {
      meta: `${typeLabel} · ${cardMeta}`,
      links: getProjectLinks(links),
    },
  };
}

export type ProjectCardDisplay = ReturnType<typeof deriveProjectDisplay>["card"];
