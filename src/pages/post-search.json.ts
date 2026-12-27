import { getImage } from "astro:assets";
import { dateKey, getArchive, getPosts, postUrl, topic } from "@/lib/posts";

export type SearchEntry = {
  title: string;
  href: string;
  year: string;
  tags: [string, string][];
  image?: string;
};

// Share the same small covers as the archive. The production collection omits drafts.
export async function GET() {
  const posts = [...(await getArchive()), ...(await getPosts("en"))];
  const index = await Promise.all(
    posts.map(async (post): Promise<SearchEntry> => {
      const { title, createdAt, tags, thumbnail } = post.data;
      const image = thumbnail
        ? await getImage({ src: thumbnail, width: 144, height: 108, fit: "cover" })
        : undefined;
      return {
        title,
        href: postUrl(post),
        year: dateKey(createdAt).slice(0, 4),
        tags: tags.map((tag) => [topic(tag), tag]),
        image: image?.src,
      };
    }),
  );
  return Response.json(index);
}
