import { cache } from "react";
import { articles } from "@/data/articles";
import { blogDatabase } from "./telegram-blog.mjs";

export const getPublishedArticles = cache(async () => {
  try {
    const response = await blogDatabase("blog_posts?select=slug,title,description,topic,sections,created_at&order=created_at.desc&limit=1000");
    if (!response.ok) return articles;
    const rows = await response.json();
    if (!Array.isArray(rows)) return articles;
    return [...rows, ...articles];
  } catch {
    return articles;
  }
});
