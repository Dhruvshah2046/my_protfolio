import Link from "next/link";
import { getPublishedArticles } from "@/lib/published-articles";

export default async function HomeBlog() {
  const articles = await getPublishedArticles();
  const recent = articles.slice(0, 4);

  return (
    <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: "18px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          borderBottom: "1px solid rgba(128,128,128,0.22)",
          paddingBottom: "12px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              opacity: 0.6,
            }}
          >
            Editorial Dispatch
          </div>
          <h2
            style={{
              fontFamily: "'Newsreader', serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "28px",
              lineHeight: 1.1,
              margin: "4px 0 0",
            }}
          >
            Developer Journal
          </h2>
        </div>

        <Link
          href="/blog"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10.5px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            textDecoration: "underline",
            textUnderlineOffset: "4px",
            color: "inherit",
            opacity: 0.85,
          }}
        >
          All Issues ({articles.length}) →
        </Link>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {recent.map((article, idx) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            style={{
              display: "block",
              padding: "14px 16px",
              borderRadius: "6px",
              border: "1px solid rgba(128,128,128,0.22)",
              background: "rgba(128,128,128,0.06)",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                opacity: 0.65,
                marginBottom: "6px",
              }}
            >
              <span>0{idx + 1} — {article.topic || "Engineering"}</span>
              <span>Read ↗</span>
            </div>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                margin: "0 0 5px",
              }}
            >
              {article.title}
            </h3>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "13px",
                lineHeight: 1.5,
                opacity: 0.72,
                margin: 0,
              }}
            >
              {article.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
