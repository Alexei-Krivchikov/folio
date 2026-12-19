import { deriveProjectDisplay, findFeaturedProject, getProjects } from "@/lib/projects";
import { ProjectGrid } from "./project-grid";

export function Projects() {
  const projects = getProjects();
  const featuredSlug = findFeaturedProject(projects)?.slug;
  const cards = projects.map((project) => deriveProjectDisplay(project).card);

  return (
    <section id="projects" className="mx-auto w-full max-w-5xl px-6 py-16">
      <ProjectGrid cards={cards} featuredSlug={featuredSlug} />
    </section>
  );
}
