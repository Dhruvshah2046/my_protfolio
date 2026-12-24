import { cache } from "react";
import { articles } from "@/data/articles";
import { blogDatabase } from "./telegram-blog.mjs";

export async function getHiddenSlugs() {
  const response = await blogDatabase("blog_hidden_posts?select=slug&limit=10000");
  if (!response.ok) throw new Error("Hidden posts could not be loaded.");
  const rows = await response.json();
  return new Set(rows.map((row) => row.slug));
}

export const getPublishedArticles = cache(async () => {
  try {
    const [response, hidden] = await Promise.all([
      blogDatabase("blog_posts?select=slug,title,description,topic,sections,created_at&order=created_at.desc&limit=1000"),
      getHiddenSlugs(),
    ]);
    if (!response.ok) return articles;
    const rows = await response.json();
    if (!Array.isArray(rows)) return articles;
    return [...rows, ...articles].filter((article) => !hidden.has(article.slug));
  } catch {
    return articles;
  }
});
