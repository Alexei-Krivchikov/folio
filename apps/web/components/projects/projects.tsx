import { deriveProjectDisplay, findFeaturedProject, getProjects } from "@/lib/projects";
import { ProjectGrid } from "./project-grid";

export function Projects() {
  const projects = getProjects();
  const featuredSlug = findFeaturedProject(projects)?.slug;

  return (
    <section id="projects" className="mx-auto w-full max-w-5xl px-6 py-16">
      <ProjectGrid projects={projects.map(deriveProjectDisplay)} featuredSlug={featuredSlug} />
    </section>
  );
}
