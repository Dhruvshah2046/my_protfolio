"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import styles from "./blog.module.css";

export default function ArticleBrowser({ articles }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All topics");
  const topics = ["All topics", ...new Set(articles.map((article) => article.topic))];
  const filtered = useMemo(() => articles.filter((article) => {
    const matchesTopic = topic === "All topics" || article.topic === topic;
    const matchesQuery = [article.title, article.description, article.topic].join(" ").toLowerCase().includes(query.trim().toLowerCase());
    return matchesTopic && matchesQuery;
  }), [articles, query, topic]);
  const featured = !query.trim() && topic === "All topics" ? filtered[0] : null;
  const rest = featured ? filtered.slice(1) : filtered;
  return (
    <section aria-label="Browse articles">
      <div className={styles.filters}>
        <label className={styles.searchLabel}>
          <span>Search articles</span>
          <input type="search" placeholder="Search by title or topic" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label className={styles.searchLabel}>
          <span>Topic</span>
          <select value={topic} onChange={(event) => setTopic(event.target.value)}>
            {topics.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      {featured && (
        <Link href={`/blog/${featured.slug}`} className={styles.feature}>
          <div>
            <p className={styles.kicker}>Featured article / {featured.topic}</p>
            <h2>{featured.title}</h2>
            <p>{featured.description}</p>
            <span className={styles.readLink}>Read featured article &rarr;</span>
          </div>
          <div className={styles.art} aria-hidden="true"><span>&lt;/&gt;</span></div>
        </Link>
      )}
      <div className={styles.resultsHeading}>
        <h2>{featured ? "More articles" : "Articles"}</h2>
        <span aria-live="polite">{filtered.length} {filtered.length === 1 ? "article" : "articles"}</span>
      </div>
      {rest.length ? (
        <div className={styles.grid}>
          {rest.map((article) => (
            <Link className={styles.card} key={article.slug} href={`/blog/${article.slug}`}>
              <span className={styles.kicker}>{article.topic}</span>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <span className={styles.readLink}>Read article &rarr;</span>
            </Link>
          ))}
        </div>
      ) : <p className={styles.intro}>No matching articles. Try another search or topic.</p>}
    </section>
  );
}
