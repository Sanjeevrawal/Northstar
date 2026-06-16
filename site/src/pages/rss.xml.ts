import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { app } from "@data/app";

export async function GET() {
  const posts = (await getCollection("blog"))
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: "NorthStar Blog",
    description: "Habit tracking, mood, privacy, Android widgets, routines, and personal growth guides.",
    site: app.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.slug}/`
    }))
  });
}
