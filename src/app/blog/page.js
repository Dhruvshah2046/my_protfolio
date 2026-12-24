import Link from "next/link";
import { articles } from "@/data/articles";
import styles from "./blog.module.css";

export const metadata = {
  title: "Developer Blog",
  description: "Read Dhruv Shah's project articles on computer vision, full-stack development, Python and interactive 3D web experiences.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Developer Blog | Dhruv Shah", url: "/blog", description: "Technical articles and project breakdowns by Dhruv Shah." },
};

export default function BlogPage() {
  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Blog navigation">
        <Link className={styles.link} href="/">Portfolio</Link>
        <Link className={styles.link} href="/#projects">Projects</Link>
      </nav>
      <p className={styles.kicker}>Notes from Dhruv Shah</p>
      <h1 className={styles.title}>Developer Blog</h1>
      <p className={styles.intro}>Project breakdowns covering the tools, design choices and data flows behind my web and computer vision work.</p>
      <div className={styles.grid}>
        {articles.map((article) => (
          <Link className={styles.card} key={article.slug} href={`/blog/${article.slug}`}>
            <span className={styles.kicker}>{article.topic}</span>
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <span className={styles.link} style={{ display: "inline-block", marginTop: 20 }}>Read article</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
