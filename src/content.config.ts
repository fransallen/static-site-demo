import { defineCollection } from "astro/content/config";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/posts",
    // Thousands of posts fit in memory better when rendered on demand.
    deferRender: true,
  }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    tags: z.array(z.string()),
    author: z.string(),
    published: z.coerce.date(),
  }),
});

export const collections = { posts };
