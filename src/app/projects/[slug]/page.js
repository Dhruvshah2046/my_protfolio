import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticles } from "@/lib/published-articles";
import { projects } from "@/data/projects";

const siteUrl = "https://dhruvdevelop.vercel.app";
export const dynamic = "force-dynamic";

const descriptions = {
  "epic-eats": "Explore Dhruv Shah's Epic Eats case study, a food delivery web application with interactive 3D product views, GSAP animation, and a MySQL backend.",
  "sync-management": "Explore Sync, Dhruv Shah's collaborative project management app built with TypeScript, GraphQL, PostgreSQL, and real-time updates.",
  "trafix": "Explore Trafix, Dhruv Shah's edge AI traffic management project using YOLOv8, Raspberry Pi, and MQTT.",
  "virtual-painter": "Explore Virtual Painter, Dhruv Shah's webcam drawing application built with Python, OpenCV, and MediaPipe.",
  "zoro-legend": "Explore Dhruv Shah's cinematic Roronoa Zoro web experience built with Three.js, React, GSAP, and GLSL shaders.",
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const title = project.title.replace(/\n/g, " ");
  const description = descriptions[slug];
  const url = `${siteUrl}/projects/${slug}`;
  return {
    title: `${title} Case Study`,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: `${title} | Dhruv Shah`, description, images: [`${siteUrl}/opengraph-image`] },
    twitter: { card: "summary_large_image", title: `${title} | Dhruv Shah`, description, images: [`${siteUrl}/opengraph-image`] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const title = project.title.replace(/\n/g, " ");
  const articles = await getPublishedArticles();
  const relatedArticles = articles.filter((article) => article.project === slug);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description: project.briefSections[0].body,
    url: `${siteUrl}/projects/${slug}`,
    author: { "@type": "Person", name: "Dhruv Shah", url: siteUrl },
  };
  return (
    <main className="case-study-page" style={{ maxWidth: 850, margin: "0 auto", padding: "64px 24px 100px", color: "#eee", lineHeight: 1.7 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" style={{ marginBottom: 40 }}>
        <Link href="/?workspace=projects" style={{ color: "#83e6d6", textDecoration: "underline" }}>Portfolio projects</Link>
      </nav>
      <article>
        <p style={{ color: "#83e6d6" }}>Project case study</p>
        <h1 style={{ fontSize: "clamp(36px, 7vw, 72px)", lineHeight: 1.1, margin: "16px 0" }}>{title}</h1>
        <p style={{ color: "#bbb" }}>By <Link href="/" style={{ textDecoration: "underline" }}>Dhruv Shah</Link></p>
        <img src={project.img} alt={`${title} project cover`} style={{ width: "100%", maxHeight: 460, objectFit: "contain", margin: "24px 0", background: "#141418" }} />
        <p>{project.tech.join(" / ")}</p>
        {project.briefSections.map((section) => (
          <section key={section.title} style={{ marginTop: 32 }}>
            <h2 style={{ fontSize: 26, color: "#fff" }}>{section.title}</h2>
            <p style={{ color: "#ccc" }}>{section.body}</p>
          </section>
        ))}
        {project.demoUrl && <p style={{ marginTop: 32 }}><a href={project.demoUrl} style={{ color: "#83e6d6", textDecoration: "underline" }}>View {title} project</a></p>}
      </article>
      {relatedArticles.length > 0 && <section style={{ marginTop: 36 }}><h2>Related articles</h2><ul>{relatedArticles.map((article) => <li key={article.slug}><Link href={`/blog/${article.slug}`} style={{ color: "#83e6d6", textDecoration: "underline" }}>{article.title}</Link></li>)}</ul></section>}
      <nav aria-label="More projects" style={{ marginTop: 56 }}>
        <h2>More projects</h2>
        <ul>
          {projects.filter((item) => item.slug !== slug).map((item) => (
            <li key={item.slug}><Link href={`/projects/${item.slug}`} style={{ color: "#83e6d6", textDecoration: "underline" }}>{item.title.replace(/\n/g, " ")}</Link></li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
