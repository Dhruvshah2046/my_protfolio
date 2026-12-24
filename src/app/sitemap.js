import { articles } from "@/data/articles";
import { projects } from "@/data/projects";

const siteUrl = "https://dhruvdevelop.vercel.app";

export default function sitemap() {
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/blog` },
    ...articles.map(({ slug }) => ({ url: `${siteUrl}/blog/${slug}` })),
    ...projects.map(({ slug }) => ({
      url: `${siteUrl}/projects/${slug}`,
    })),
  ];
}
