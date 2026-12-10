import { readFile } from "node:fs/promises";
import path from "node:path";
import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import { imageSize } from "image-size";
import { assertUniqueProjects, projectSchema } from "./lib/project-schema";

const projects = defineCollection({
  name: "projects",
  directory: "content/projects",
  include: "*.mdx",
  schema: projectSchema,
  transform: async (document, context) => {
    const documents = await context.collection.documents();
    assertUniqueProjects(documents);

    const body = await compileMDX(context, document);
    const gallery = await Promise.all(
      document.gallery.map(async (image) => {
        const file = path.join(process.cwd(), "public", image.src);
        const { width, height } = imageSize(await readFile(file));
        return { ...image, width, height };
      }),
    );
    const { content: _content, ...project } = document;
    return { ...project, gallery, body };
  },
});

export default defineConfig({
  content: [projects],
});
