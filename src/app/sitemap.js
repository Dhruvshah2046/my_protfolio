import { getPublishedArticles } from "@/lib/published-articles";
import { projects } from "@/data/projects";

const siteUrl = "https://dhruvdevelop.vercel.app";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const articles = await getPublishedArticles();
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/blog` },
    ...articles.map(({ slug }) => ({ url: `${siteUrl}/blog/${slug}` })),
    ...projects.map(({ slug }) => ({
      url: `${siteUrl}/projects/${slug}`,
    })),
  ];
}
