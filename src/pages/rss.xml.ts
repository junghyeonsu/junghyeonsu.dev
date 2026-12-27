import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { DOMAIN } from "@/constants";
import { isDraft } from "@/lib/drafts";
import { dateKey, getPosts, postUrl } from "@/lib/posts";

export async function GET(context: APIContext) {
  const posts = await getPosts();

  return rss({
    title: "정현수 블로그",
    description: "디자인 엔지니어 정현수가 만들고 배우는 과정을 기록해요.",
    site: context.site || DOMAIN,
    items: posts
      .filter((post) => !isDraft(post))
      .map((post) => ({
        title: post.data.title,
        pubDate: new Date(dateKey(post.data.createdAt)),
        description: post.data.description,
        link: `${postUrl(post)}/`,
      })),
    customData: "<language>ko</language>",
  });
}
