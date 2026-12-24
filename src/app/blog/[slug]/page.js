import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticles } from "@/lib/published-articles";
import ShareArticle from "../ShareArticle";
import styles from "../blog.module.css";

const siteUrl = "https://dhruvdevelop.vercel.app";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const articles = await getPublishedArticles();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  const url = `${siteUrl}/blog/${slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: { type: "article", title: article.title, description: article.description, url, images: [`${siteUrl}/opengraph-image`] },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [`${siteUrl}/twitter-image`] },
  };
}
export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const articles = await getPublishedArticles();
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const url = `${siteUrl}/blog/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: url,
    ...(article.created_at ? { datePublished: article.created_at } : {}),
    author: { "@type": "Person", name: "Dhruv Shah", url: siteUrl },
  };
  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <nav className={styles.nav} aria-label="Article navigation">
          <Link className={styles.link} href="/">Portfolio</Link>
          <Link className={styles.backButton} href="/blog">&#8592; Back to blog</Link>
        </nav>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <p className={styles.kicker}>{article.topic}</p>
        <h1 className={styles.title}>{article.title}</h1>
        <p className={styles.intro}>{article.description}</p>
        <p style={{ marginTop: 18, color: "#c5c0cd" }}>By Dhruv Shah</p>
        <ShareArticle url={url} title={article.title} />
        {article.sections.map((section) => (
          <section key={section.title} className={styles.section}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
        {article.project && <p style={{ marginTop: 36 }}><Link className={styles.link} href={`/projects/${article.project}`}>View the related project case study</Link></p>}
        <section className={styles.section}>
          <h2>More articles</h2>
          <ul style={{ paddingLeft: 22 }}>
            {articles.filter((item) => item.slug !== slug).map((item) => (
              <li key={item.slug} style={{ marginBottom: 12 }}><Link className={styles.link} href={`/blog/${item.slug}`}>{item.title}</Link></li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
