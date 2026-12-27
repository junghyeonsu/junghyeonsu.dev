import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { includeDrafts } from "./lib/drafts";

const blog = defineCollection({
  loader: glob({
    pattern: includeDrafts ? "**/*.mdx" : ["**/*.mdx", "!_drafts/**"],
    base: "./content",
    // Translations share a URL slug. Using it as the collection ID loses one version.
    generateId: ({ entry }) => entry,
  }),
  schema: ({ image }) =>
    z.object({
      slug: z.string(),
      title: z.string(),
      description: z.string(),
      thumbnail: image().optional(),
      showCover: z.boolean().optional(),
      thumbnailSource: z.string().nullable().optional(),
      tags: z.array(z.string()),
      createdAt: z.string(),
      updatedAt: z.string().nullable().optional(),
      featured: z.boolean().nullable().optional().default(false),
      locale: z.enum(["en"]).optional(),
    }),
});

const portfolio = defineCollection({
  loader: glob({
    pattern: "**/*.mdx",
    base: "./portfolio",
    generateId: ({ entry }) => entry,
  }),
  schema: ({ image }) =>
    z.object({
      slug: z.string(),
      locale: z.enum(["en"]).optional(),
      title: z.string(),
      description: z.string(),
      thumbnail: image().optional(),
      createdAt: z.string(),
      updatedAt: z.string().nullable().optional(),
      featured: z.boolean().nullable().optional().default(false),
    }),
});

export const collections = { blog, portfolio };
