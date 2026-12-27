import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import type { ImageMetadata } from "astro";
import { imageMetadata } from "astro/assets/utils";

export type Picture = ImageMetadata | string;

interface Caption {
  alt: string;
  caption?: string;
}

export interface Still extends Caption {
  src: Picture;
}

export interface Movie extends Caption {
  video: string;
  poster: Picture;
  captions?: string;
  loop?: boolean;
  lang?: "ko" | "en";
}

export type MediaItem = Still | Movie;

export const urlOf = (image: Picture) => (typeof image === "string" ? image : image.src);

// Reserve space in the static HTML, including for files referenced by public URL.
export async function dimensionsOf(image: Picture) {
  if (typeof image !== "string") return { width: image.width, height: image.height };
  if (!image.startsWith("/") || image.startsWith("//")) return {};
  const root = resolve("public");
  const file = resolve(root, decodeURIComponent(image.split(/[?#]/)[0].slice(1)));
  if (!file.startsWith(root + sep)) return {};
  const { width, height } = await imageMetadata(await readFile(file), image);
  return { width, height };
}
