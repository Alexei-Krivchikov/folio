import { z } from "zod";

export const projectSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be kebab-case"),
    order: z.number().int().positive(),
    name: z.string().min(1),
    type: z.enum(["commercial", "personal"]),
    year: z.string().min(1),
    summary: z.string().min(1),
    stack: z.array(z.string().min(1)).nonempty(),
    employer: z.string().min(1).optional(),
    accent: z
      .string()
      .regex(/^#[0-9a-f]{6}$/i, "accent must be a #rrggbb hex colour")
      .optional(),
    links: z
      .object({
        github: z.array(z.object({ label: z.string().min(1), url: z.url() })).optional(),
        website: z.url().optional(),
      })
      .default({}),
    cover: z.string().startsWith("/"),
    gallery: z.array(z.object({ src: z.string().startsWith("/"), alt: z.string().min(1) })).default([]),
    content: z.string(),
  })
  .superRefine((project, ctx) => {
    if (project.type === "commercial") {
      if (!project.employer) {
        ctx.addIssue({
          code: "custom",
          path: ["employer"],
          message: 'A commercial project requires "employer"',
        });
      }
      if (project.links.github) {
        ctx.addIssue({
          code: "custom",
          path: ["links", "github"],
          message: 'A commercial project must not have "links.github"',
        });
      }
      return;
    }

    if (project.employer) {
      ctx.addIssue({
        code: "custom",
        path: ["employer"],
        message: 'A personal project must not have "employer"',
      });
    }
  });

export type ProjectType = z.infer<typeof projectSchema>["type"];

export type ProjectLinks = z.infer<typeof projectSchema>["links"];

type ProjectIdentity = {
  slug: string;
  order: number;
  _meta: { filePath: string };
};

const IDENTITY_FIELDS = ["slug", "order"] as const;

export function assertUniqueProjects(documents: readonly ProjectIdentity[]): void {
  const problems = IDENTITY_FIELDS.flatMap((field) => {
    const groups = new Map<string | number, ProjectIdentity[]>();
    for (const document of documents) {
      const value = document[field];
      const group = groups.get(value);
      if (group) {
        group.push(document);
      } else {
        groups.set(value, [document]);
      }
    }

    return [...groups]
      .filter(([, group]) => group.length > 1)
      .map(
        ([value, group]) =>
          `Duplicate project ${field} "${value}" in: ${group.map((document) => document._meta.filePath).join(", ")}`,
      );
  });

  if (problems.length > 0) {
    throw new Error(problems.join("\n"));
  }
}
