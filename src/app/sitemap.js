import { projects } from "@/data/projects";

const siteUrl = "https://dhruvdevelop.vercel.app";

export default function sitemap() {
  return [
    { url: siteUrl, priority: 1 },
    ...projects.map(({ slug }) => ({
      url: `${siteUrl}/projects/${slug}`,
    })),
  ];
}
