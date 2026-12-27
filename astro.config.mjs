import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import {
  transformerMetaHighlight,
  transformerNotationHighlight,
  transformerNotationDiff,
} from "@shikijs/transformers";

// Some essays predate the layout's page title and start their sections at h1.
// Shift that entire outline together, before Astro extracts headings for the table of contents.
function sectionHeadings() {
  return (tree) => {
    if (!tree.children.some((node) => node.type === "heading" && node.depth === 1)) return;
    for (const node of tree.children) {
      if (node.type === "heading") node.depth = Math.min(6, node.depth + 1);
    }
  };
}

export default defineConfig({
  site: "https://junghyeonsu.com",
  redirects: {
    "/projects/seed": "/portfolio/seed/",
    "/en/projects/seed": "/en/portfolio/seed/",
  },
  integrations: [
    react(),
    mdx(),
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
    ssr: { noExternal: ["@seed-design/css"] },
  },
  markdown: {
    remarkPlugins: [sectionHeadings],
    shikiConfig: {
      theme: "github-dark-high-contrast",
      // Preserve the original language label for GROQ snippets without a bundled grammar.
      langAlias: { groq: "plaintext" },
      transformers: [
        transformerMetaHighlight(),
        transformerNotationHighlight(),
        transformerNotationDiff(),
      ],
    },
  },
  image: {
    // Skip processing for GIF files to avoid pixel limit errors with large animated GIFs
    service: {
      entrypoint: "astro/assets/services/sharp",
      config: {
        limitInputPixels: false,
      },
    },
  },
});
