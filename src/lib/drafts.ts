import type { Post } from "./posts";

// Local previews can include unpublished posts. The production loader excludes the entire directory.
export const includeDrafts = import.meta.env.DEV || process.env.JUNE_DRAFTS === "1";
export const isDraft = (post: Post) => post.id.startsWith("_drafts/");
