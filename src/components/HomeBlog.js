import Link from "next/link";
import { getPublishedArticles } from "@/lib/published-articles";
import styles from "@/app/blog/blog.module.css";

export default async function HomeBlog() {
  const articles = await getPublishedArticles();
  const recent = articles.slice(0, 3);
  return (
    <section id="blog" style={{ position: "relative", padding: "100px clamp(24px, 5vw, 72px) 120px", borderTop: "1px solid #241931" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <p className={styles.kicker}>Writing / Dhruv Shah</p>
        <h2 className={styles.title} style={{ fontSize: "clamp(38px, 6vw, 80px)" }}>Developer Blog</h2>
        <p className={styles.intro}>Notes on building web apps, creative experiences and computer vision projects.</p>
        <div className={styles.grid}>
          {recent.map((article) => (
            <Link key={article.slug} href={`/blog/${article.slug}`} className={styles.card}>
              <span className={styles.kicker}>{article.topic}</span>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <span className={styles.readLink}>Read article &rarr;</span>
            </Link>
          ))}
        </div>
        <Link href="/blog" className={styles.pill} style={{ marginTop: 32 }}>Explore all articles &rarr;</Link>
      </div>
    </section>
  );
}
