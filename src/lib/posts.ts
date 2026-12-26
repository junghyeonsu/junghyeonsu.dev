import { type CollectionEntry, getCollection } from "astro:content";
import { koreanTagNames, POSTS_PER_PAGE, WORDS_PER_MINUTE } from "@/constants";

export type Post = CollectionEntry<"blog">;
export type Language = "ko" | "en";

export const dateKey = (input: string) => input.replaceAll("/", "-");
export const postUrl = ({ data }: Post) => `${data.locale ? "/en" : ""}/posts/${data.slug}`;
export const topic = (tag: string, lang: Language = "ko") =>
  lang === "ko"
    ? koreanTagNames[tag] || tag
    : tag === "short"
      ? "Short notes"
      : tag.replaceAll("-", " ");
export const readingTime = (post: Post) => {
  const words = post.body?.trim().split(/\s+/).length ?? 0;
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  return post.data.locale ? `${minutes} min read` : `${minutes}분`;
};

export function formatDate(input: string, lang: Language = "ko") {
  const date = new Date(dateKey(input));
  if (Number.isNaN(date.getTime())) return input;
  return date.toLocaleDateString(lang === "ko" ? "ko-KR" : "en-US", {
    year: "numeric",
    month: lang === "ko" ? "long" : "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export const pageUrl = (page: number, tag?: string) => {
  const root = tag ? `/tags/${tag}` : "";
  return page === 1 ? root || "/" : `${root}/${page}`;
};

export async function getPosts(lang: Language = "ko") {
  const posts = await getCollection("blog", ({ data }) => (data.locale ?? "ko") === lang);
  return posts.sort((a, b) => dateKey(b.data.createdAt).localeCompare(dateKey(a.data.createdAt)));
}

export async function getArchive() {
  return (await getPosts()).filter(({ data }) => data.title !== "정현수 포트폴리오");
}

// The home feed skips shorts and devlogs. They still have posts, tags, and search results.
export function listed(posts: Post[]) {
  return posts.filter(
    ({ data }) => !data.tags.some((tag) => tag === "short" || tag === "side-project-devlog"),
  );
}

export async function getListedPosts() {
  return listed(await getArchive());
}

export function pages(count: number) {
  return Array.from({ length: Math.ceil(count / POSTS_PER_PAGE) }, (_, i) => i + 1);
}

export function topics(posts: Post[]) {
  const counts = new Map<string, number>();
  for (const { data } of posts) {
    for (const tag of data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return Array.from(counts, ([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count);
}

// A missing description is common in the older essays. Show an actual paragraph, never MDX markup.
export function lead(post: Post) {
  if (post.data.description.trim()) return post.data.description.trim();
  const excerpt = (post.body ?? "")
    .replace(/^`{3}.*?^`{3}/gms, "")
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .find(
      (s) =>
        /^[가-힣A-Za-z0-9“‘"]/.test(s) &&
        !/^(?:import|export)\b|[<>{}]|!\[/.test(s) &&
        s.length > 18,
    );
  if (!excerpt) return "";
  const plain = excerpt
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[\\*`]/g, "")
    .replace(/\s+/g, " ");
  if (plain.length <= 108) return plain;
  return `${plain.slice(0, 108).replace(/\s+\S*$/, "")}…`;
}
