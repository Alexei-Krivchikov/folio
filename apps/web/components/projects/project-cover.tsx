import { cn } from "@folio/ui";
import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "@/lib/projects";

export const PROJECT_ARTICLE_IMAGE_SIZES = "(min-width: 1072px) 976px, calc(100vw - 48px)";

const coverVariants = {
  card: {
    className: "border-b border-border",
    sizes: "(min-width: 1024px) 476px, (min-width: 768px) calc((100vw - 72px) / 2), calc(100vw - 48px)",
    priority: false,
  },
  featured: {
    className: "border-b border-border lg:aspect-auto lg:w-[45%] lg:shrink-0 lg:border-r lg:border-b-0",
    sizes: "(min-width: 1024px) 440px, calc(100vw - 48px)",
    priority: true,
  },
  "case-study": {
    className: "border border-border mt-10 rounded-xl",
    sizes: PROJECT_ARTICLE_IMAGE_SIZES,
    priority: true,
  },
  next: {
    className: "border-border rounded-none border-0 border-b",
    sizes: PROJECT_ARTICLE_IMAGE_SIZES,
    priority: false,
  },
};

export function ProjectCover({
  project,
  variant,
}: {
  project: Pick<Project, "slug" | "name" | "cover">;
  variant: keyof typeof coverVariants;
}) {
  const { className, sizes, priority } = coverVariants[variant];

  return (
    <ViewTransition name={`project-cover-${project.slug}`}>
      <div className={cn("relative aspect-video overflow-hidden", className)}>
        <Image
          src={project.cover}
          alt={`${project.name} preview`}
          fill
          priority={priority}
          quality={90}
          sizes={sizes}
          className="object-cover object-top-left"
        />
      </div>
    </ViewTransition>
  );
}
