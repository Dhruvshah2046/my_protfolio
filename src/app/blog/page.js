import Link from "next/link";
import { getPublishedArticles } from "@/lib/published-articles";
import ArticleBrowser from "./ArticleBrowser";
import styles from "./blog.module.css";

export const metadata = {
  title: "Developer Blog",
  description: "Read Dhruv Shah's project articles on computer vision, full-stack development, Python and interactive 3D web experiences.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Developer Blog | Dhruv Shah", url: "/blog", description: "Technical articles and project breakdowns by Dhruv Shah." },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const articles = await getPublishedArticles();
  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Blog navigation">
        <Link className={styles.backButton} href="/">&#8592; Back to portfolio</Link>
        <Link className={styles.link} href="/#projects">Projects</Link>
      </nav>
      <p className={styles.kicker}>Notes from Dhruv Shah</p>
      <h1 className={styles.title}>Developer Blog</h1>
      <p className={styles.intro}>Project breakdowns covering the tools, design choices and data flows behind my web and computer vision work.</p>
      <ArticleBrowser articles={articles.map(({ slug, title, description, topic }) => ({ slug, title, description, topic }))} />
    </main>
  );
}
