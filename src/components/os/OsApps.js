"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Folder,
  ArrowUpRight,
  Eye,
  Send,
  Check,
  Terminal,
  Sparkles,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/projects";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiFramer,
  SiThreedotjs,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiFigma,
  SiGit,
  SiVercel,
  SiDocker,
  SiPython,
  SiOpencv,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { FaCodeBranch, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";

const EASE = [0.22, 1, 0.36, 1];

function useThemeTokens(isDark) {
  return {
    ink: isDark ? "#ECE9DF" : "#1B1A17",
    muted: isDark ? "rgba(236, 233, 223, 0.6)" : "rgba(27, 26, 23, 0.62)",
    subtle: isDark ? "rgba(236, 233, 223, 0.38)" : "rgba(27, 26, 23, 0.42)",
    surface: isDark ? "#1C1D1A" : "#EBE6DA",
    card: isDark ? "#191A17" : "#FAF8F3",
    border: isDark ? "#3A3933" : "#1B1A17",
    softBorder: isDark ? "rgba(236,233,223,0.12)" : "rgba(27,26,23,0.14)",
    accent: isDark ? "#2DD4BF" : "#0F766E",
    accentBg: isDark ? "rgba(45, 212, 191, 0.12)" : "rgba(15, 118, 110, 0.1)",
  };
}

/* ─── 1. Welcome App ─── */
export function WelcomeApp({ isDark, onOpenWindow }) {
  const t = useThemeTokens(isDark);

  return (
    <div style={{ padding: "clamp(24px, 3vw, 34px)" }}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "5px 12px",
          borderRadius: "4px",
          border: `1px solid ${t.softBorder}`,
          background: t.surface,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "10px",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: t.accent,
          marginBottom: "20px",
        }}
      >
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: t.accent,
          }}
        />
        System Ready — Available for Select Work
      </div>

      <h1
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: "clamp(30px, 3.8vw, 48px)",
          lineHeight: 1.03,
          letterSpacing: "-0.04em",
          color: t.ink,
          margin: "0 0 14px",
        }}
      >
        Dhruv Shah,{" "}
        <span
          style={{
            fontFamily: "'Newsreader', serif",
            fontStyle: "italic",
            fontWeight: 400,
            color: t.accent,
          }}
        >
          engineering
        </span>{" "}
        calm &amp; capable software.
      </h1>

      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "15px",
          lineHeight: 1.65,
          color: t.muted,
          margin: "0 0 24px",
          maxWidth: "540px",
        }}
      >
        Full-stack developer &amp; creative technologist building fast web platforms, interactive 3D experiences, and edge computer-vision systems.
      </p>

      {/* System Specs Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "10px",
          padding: "14px",
          borderRadius: "6px",
          border: `1px solid ${t.softBorder}`,
          background: t.card,
          marginBottom: "24px",
        }}
      >
        {[
          { k: "Experience", v: "3+ Years" },
          { k: "Shipped", v: "20+ Builds" },
          { k: "Focus", v: "Web • 3D • AI" },
        ].map((s) => (
          <div key={s.k}>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9.5px",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: t.subtle,
              }}
            >
              {s.k}
            </div>
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "15px",
                fontWeight: 700,
                color: t.ink,
                marginTop: "3px",
              }}
            >
              {s.v}
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onOpenWindow("projects")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 18px",
            borderRadius: "6px",
            border: `1.5px solid ${t.border}`,
            background: t.ink,
            color: isDark ? "#141513" : "#F5F2EB",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
        >
          <Folder size={14} />
          Open Projects
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onOpenWindow("mail")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 18px",
            borderRadius: "6px",
            border: `1.5px solid ${t.border}`,
            background: t.card,
            color: t.ink,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
        >
          <Send size={13} />
          New Mail
        </motion.button>

        <Link
          href="/blog"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            padding: "10px 14px",
            borderRadius: "6px",
            border: `1px solid ${t.softBorder}`,
            color: t.muted,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          <BookOpen size={13} />
          Journal
        </Link>
      </div>
    </div>
  );
}

/* ─── 2. Finder Projects App ─── */
export function FinderProjectsApp({ isDark, onPreviewProject }) {
  const t = useThemeTokens(isDark);
  const [allProjects, setAllProjects] = useState(projects);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/projects")
      .then((res) => (res.ok ? res.json() : { projects: [] }))
      .then((data) => {
        if (!active || !Array.isArray(data.projects) || data.projects.length === 0) return;
        const dynamicProjects = data.projects.map((row, idx) => ({
          num: String(projects.length + idx + 1).padStart(2, "0"),
          title: row.title || "Untitled Project",
          img: row.img || "/images/sync-cover.png",
          briefSections: [
            { title: "Overview", body: row.overview || `Live web project: ${row.title}` },
          ],
          demoUrl: row.demo_url || "#",
          tech: Array.isArray(row.tech) ? row.tech : [],
        }));
        setAllProjects([...projects, ...dynamicProjects]);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const current = allProjects[selectedIdx] || allProjects[0];
  const cleanTitle = current?.title?.replace(/\n/g, " ") || "";
  const summary = current?.briefSections?.[0]?.body || "";
  const shortSummary = summary.length > 220 ? `${summary.slice(0, 220).trimEnd()}…` : summary;

  return (
    <div
      className="finder-layout"
      style={{
        display: "grid",
        gridTemplateColumns: "210px 1fr",
        minHeight: "420px",
      }}
    >
      {/* Left Sidebar: Project Directory */}
      <div
        className="finder-sidebar"
        style={{
          borderRight: `1px solid ${t.softBorder}`,
          background: t.surface,
          padding: "12px 8px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "9.5px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: t.subtle,
            padding: "4px 10px 8px",
          }}
        >
          Directory ({allProjects.length})
        </div>

        {allProjects.map((p, idx) => {
          const active = idx === selectedIdx;
          const name = p.title.replace(/\n/g, " ");
          return (
            <button
              key={`${p.num}-${name}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "9px 10px",
                borderRadius: "6px",
                textAlign: "left",
                cursor: "pointer",
                color: active ? (isDark ? "#141513" : "#F5F2EB") : t.ink,
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "13px",
                fontWeight: active ? 600 : 500,
                zIndex: 1,
                transition: "color 0.2s ease",
              }}
            >
              {active && (
                <motion.span
                  layoutId="finder-active-row"
                  transition={{ type: "spring", stiffness: 340, damping: 32 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "6px",
                    background: t.ink,
                    zIndex: -1,
                  }}
                />
              )}
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  opacity: active ? 0.85 : 0.45, flexShrink: 0, whiteSpace: "nowrap",
                }}
              >
                {p.num}
              </span>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Pane: File Inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.num + cleanTitle}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE }}
          style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px" }}
        >
          {/* Preview Image */}
          <div
            onClick={() => onPreviewProject(current)}
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 9",
              borderRadius: "6px",
              overflow: "hidden",
              border: `1px solid ${t.softBorder}`,
              background: "#111",
              cursor: "pointer",
            }}
          >
            <img
              src={current.img || "/images/sync-cover.png"}
              alt={cleanTitle}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                padding: "5px 10px",
                borderRadius: "4px",
                background: "rgba(20,21,19,0.84)",
                color: "#F5F2EB",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.08em",
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <Eye size={11} />
              Preview
            </div>
          </div>

          <div>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: t.ink,
                margin: "0 0 8px",
              }}
            >
              {cleanTitle}
            </h3>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "13.5px",
                lineHeight: 1.65,
                color: t.muted,
                margin: 0,
              }}
            >
              {shortSummary}
            </p>
          </div>

          {/* Tech Chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {(current.tech || []).slice(0, 6).map((tech) => (
              <span
                key={tech}
                style={{
                  padding: "4px 10px",
                  borderRadius: "4px",
                  border: `1px solid ${t.softBorder}`,
                  background: t.card,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10.5px",
                  color: t.ink,
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", paddingTop: "4px" }}>
            <button
              type="button"
              onClick={() => onPreviewProject(current)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "9px 16px",
                borderRadius: "6px",
                border: `1.5px solid ${t.border}`,
                background: t.accent,
                color: "#FFFFFF",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              <ArrowUpRight size={13} />
              {current.demoUrl?.endsWith(".pdf") ? "Open PDF" : "Live Preview"}
            </button>

            {current.slug && (
              <Link
                href={`/projects/${current.slug}`}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: t.ink,
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                }}
              >
                Full Case Study →
              </Link>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ─── 3. About App (README.txt) ─── */
export function AboutApp({ isDark }) {
  const t = useThemeTokens(isDark);

  return (
    <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "16px" }}>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "11px",
          color: t.accent,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        # README.txt — Dhruv Shah
      </div>

      <p
        style={{
          fontFamily: "'Newsreader', serif",
          fontStyle: "italic",
          fontSize: "21px",
          lineHeight: 1.4,
          color: t.ink,
          margin: 0,
        }}
      >
        &ldquo;I build products that balance clean systems engineering with memorable interactive craft.&rdquo;
      </p>

      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "14px",
          lineHeight: 1.7,
          color: t.muted,
          margin: 0,
        }}
      >
        I&apos;m a full-stack developer and creative technologist working across Next.js web applications, Three.js 3D experiences, and Python computer-vision pipelines.
      </p>

      <div
        style={{
          padding: "14px 16px",
          borderRadius: "6px",
          border: `1px solid ${t.softBorder}`,
          background: t.card,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "11.5px",
          lineHeight: 1.7,
          color: t.muted,
        }}
      >
        <div><strong style={{ color: t.ink }}>Epic Eats</strong> — 3D Juice Can + GSAP + MySQL delivery platform</div>
        <div><strong style={{ color: t.ink }}>Sync</strong> — TypeScript + GraphQL + WebSockets + PostgreSQL</div>
        <div><strong style={{ color: t.ink }}>Trafix</strong> — YOLOv8 + Raspberry Pi + MQTT smart traffic</div>
      </div>

      <div style={{ display: "flex", gap: "10px", paddingTop: "4px" }}>
        {[
          { label: "GitHub", href: "https://github.com/Dhruvshah2046", icon: <FaGithub size={14} /> },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/dhruvshah-dev", icon: <FaLinkedinIn size={14} /> },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              padding: "8px 14px",
              borderRadius: "6px",
              border: `1px solid ${t.softBorder}`,
              background: t.surface,
              color: t.ink,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              textDecoration: "none",
            }}
          >
            {s.icon}
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
}

/* ─── 4. Stack App (Capabilities.sys) ─── */
const stackIcons = {
  React: <SiReact />,
  "Next.js": <SiNextdotjs />,
  TypeScript: <SiTypescript />,
  "Framer Motion": <SiFramer />,
  "Three.js": <SiThreedotjs />,
  "Node.js": <SiNodedotjs />,
  PostgreSQL: <SiPostgresql />,
  MongoDB: <SiMongodb />,
  REST: <TbApi />,
  Python: <SiPython />,
  OpenCV: <SiOpencv />,
  Figma: <SiFigma />,
  "Design Systems": <MdDesignServices />,
  Git: <SiGit />,
  Vercel: <SiVercel />,
  Docker: <SiDocker />,
  "CI/CD": <FaCodeBranch />,
};

const stackTabs = [
  { id: "Frontend", items: ["Next.js", "React", "TypeScript", "Framer Motion", "Three.js"] },
  { id: "Backend & AI", items: ["Node.js", "PostgreSQL", "MongoDB", "REST", "Python", "OpenCV"] },
  { id: "Design & Ops", items: ["Figma", "Design Systems", "Git", "Vercel", "Docker", "CI/CD"] },
];

export function StackApp({ isDark }) {
  const t = useThemeTokens(isDark);
  const [tab, setTab] = useState("Frontend");
  const current = stackTabs.find((x) => x.id === tab) || stackTabs[0];

  return (
    <div style={{ padding: "22px 24px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "18px" }}>
        {stackTabs.map((item) => {
          const active = item.id === tab;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              style={{
                position: "relative",
                padding: "7px 14px",
                borderRadius: "6px",
                border: `1px solid ${active ? t.border : t.softBorder}`,
                background: active ? t.ink : t.surface,
                color: active ? (isDark ? "#141513" : "#F5F2EB") : t.ink,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10.5px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              {item.id}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))",
          gap: "10px",
        }}
      >
        {current.items.map((name) => (
          <div
            key={name}
            style={{
              padding: "12px 14px",
              borderRadius: "6px",
              border: `1px solid ${t.softBorder}`,
              background: t.card,
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <span style={{ color: t.accent, fontSize: "18px", display: "flex" }}>
              {stackIcons[name]}
            </span>
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "13.5px",
                fontWeight: 600,
                color: t.ink,
              }}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── 5. Mail App (Contact) ─── */
export function MailApp({ isDark }) {
  const t = useThemeTokens(isDark);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    budget: "",
    website: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const inputStyle = {
    width: "100%",
    padding: "9px 12px",
    borderRadius: "5px",
    border: `1px solid ${t.softBorder}`,
    background: t.card,
    color: t.ink,
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "13.5px",
    outline: "none",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSent(true);
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.error || "Failed to send message.");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div style={{ padding: "36px 28px", textAlign: "center" }}>
        <div
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            background: t.accentBg,
            color: t.accent,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "14px",
          }}
        >
          <Check size={20} />
        </div>
        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "20px",
            fontWeight: 700,
            color: t.ink,
            margin: "0 0 8px",
          }}
        >
          Message Dispatched
        </h3>
        <p style={{ fontSize: "13.5px", color: t.muted, margin: "0 0 18px" }}>
          Thanks for reaching out—I&apos;ll reply to {formData.email} shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setFormData({ name: "", email: "", phone: "", project: "", budget: "", website: "" });
          }}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: `1px solid ${t.softBorder}`,
            background: t.surface,
            color: t.ink,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            cursor: "pointer",
          }}
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "12px" }}>
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}
      />

      <div
        style={{
          padding: "8px 12px",
          borderRadius: "5px",
          background: t.surface,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "11px",
          color: t.muted,
        }}
      >
        To: <span style={{ color: t.ink }}>dhruvshah0420@gmail.com</span>
      </div>

      <div className="os-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        <input
          required
          placeholder="Your name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={inputStyle}
        />
        <input
          required
          type="email"
          placeholder="Your email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          style={inputStyle}
        />
      </div>

      <div className="os-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        <input
          required
          type="tel"
          placeholder="Phone / WhatsApp"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          style={inputStyle}
        />
        <input
          required
          placeholder="Budget (e.g. $2k–$5k)"
          value={formData.budget}
          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          style={inputStyle}
        />
      </div>

      <textarea
        required
        rows={3}
        placeholder="What are we building together?"
        value={formData.project}
        onChange={(e) => setFormData({ ...formData, project: e.target.value })}
        style={{ ...inputStyle, resize: "vertical" }}
      />

      {errorMsg && (
        <div style={{ fontSize: "12px", color: "#dc2626", fontFamily: "'JetBrains Mono', monospace" }}>
          {errorMsg}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "4px" }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10.5px", color: t.subtle }}>
          Direct API dispatch
        </span>
        <button
          type="submit"
          disabled={sending}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            padding: "10px 18px",
            borderRadius: "6px",
            border: `1.5px solid ${t.border}`,
            background: t.ink,
            color: isDark ? "#141513" : "#F5F2EB",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: sending ? "wait" : "pointer",
          }}
        >
          <Send size={13} />
          {sending ? "Sending..." : "Send Mail"}
        </button>
      </div>
    </form>
  );
}
