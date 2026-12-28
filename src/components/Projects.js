"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  AnimatePresence,
} from "framer-motion";
import { ArrowUpRight, Eye, X } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/projects";

const EASE = [0.22, 1, 0.36, 1];

/* ─── Brief Renderer (Modal) ─── */
function BriefRenderer({ sections }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {sections.map((section, i) => (
        <div key={i}>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#14b8a6",
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ color: "rgba(20,184,166,0.5)", fontSize: "9px" }}>▸</span>
            {section.title}
          </div>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "14.5px",
              lineHeight: 1.75,
              color: "rgba(245,244,238,0.62)",
              margin: 0,
            }}
          >
            {section.body}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ─── Alternating Case-Study Row ─── */
function ProjectRow({ project, index, onSelect }) {
  const rowRef = useRef(null);
  const mediaRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const spotX = useMotionValue(240);
  const spotY = useMotionValue(160);
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${spotX}px ${spotY}px, rgba(20, 184, 166, 0.16), transparent 70%)`;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 26 });

  const isReversed = index % 2 === 1;
  const cleanTitle = project.title.replace(/\n/g, " ");
  const summary = project.briefSections?.[0]?.body || "";
  const shortSummary =
    summary.length > 210 ? `${summary.slice(0, 210).trimEnd()}…` : summary;

  const handleMouseMove = (e) => {
    if (!mediaRef.current) return;
    const rect = mediaRef.current.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      ref={rowRef}
      className={`project-case-row ${isReversed ? "is-reversed" : ""}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, ease: EASE }}
      style={{
        display: "grid",
        gridTemplateColumns: "1.12fr 0.88fr",
        gap: "clamp(28px, 5vw, 64px)",
        alignItems: "center",
      }}
    >
      {/* Media Card */}
      <motion.div
        ref={mediaRef}
        className="project-case-media"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onSelect(project)}
        style={{
          y: smoothY,
          order: isReversed ? 2 : 1,
          position: "relative",
          borderRadius: "18px",
          overflow: "hidden",
          background: "#131416",
          border: isHovered
            ? "1px solid rgba(20, 184, 166, 0.32)"
            : "1px solid rgba(255, 255, 255, 0.08)",
          cursor: "pointer",
          transition: "border-color 0.35s ease",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div style={{ width: "100%", aspectRatio: "16 / 10", overflow: "hidden", background: "#111214" }}>
          <motion.img
            src={project.img || "/images/sync-cover.png"}
            alt={cleanTitle}
            loading="lazy"
            decoding="async"
            animate={{ scale: isHovered ? 1.04 : 1 }}
            transition={{ duration: 0.65, ease: EASE }}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: isHovered ? "brightness(1.04)" : "brightness(0.88)",
              transition: "filter 0.4s ease",
            }}
          />
        </div>

        {/* Cursor Spotlight */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            background: spotlight,
            opacity: isHovered ? 1 : 0,
            transition: "opacity 0.3s ease",
            pointerEvents: "none",
          }}
        />

        {/* Subtle Bottom Vignette + Quick Preview Pill */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(10,10,11,0.72) 0%, transparent 45%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            right: "16px",
            padding: "8px 14px",
            borderRadius: "999px",
            background: "rgba(10, 10, 11, 0.78)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#f5f4ee",
            opacity: isHovered ? 1 : 0.78,
            transition: "opacity 0.3s ease",
          }}
        >
          <Eye size={12} color="#5eead4" />
          Preview
        </div>
      </motion.div>

      {/* Editorial Narrative */}
      <div className="project-case-body" style={{ order: isReversed ? 1 : 2 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "14px",
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.18em",
              color: "#14b8a6",
            }}
          >
            {project.num}
          </span>
          <span style={{ width: "24px", height: "1px", background: "rgba(255,255,255,0.14)" }} />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "rgba(245, 244, 238, 0.45)",
            }}
          >
            {project.tech?.slice(0, 3).join(" • ")}
          </span>
        </div>

        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(26px, 3vw, 38px)",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#f5f4ee",
            margin: "0 0 16px",
          }}
        >
          {cleanTitle}
        </h3>

        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "15px",
            lineHeight: 1.7,
            color: "rgba(245, 244, 238, 0.56)",
            margin: "0 0 24px",
          }}
        >
          {shortSummary}
        </p>

        {/* Tech Pills */}
        {Array.isArray(project.tech) && project.tech.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
            {project.tech.slice(0, 5).map((t) => (
              <span
                key={t}
                style={{
                  padding: "5px 12px",
                  borderRadius: "999px",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  color: "rgba(245, 244, 238, 0.68)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Action Row */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px" }}>
          <motion.button
            type="button"
            onClick={() => onSelect(project)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 22px",
              borderRadius: "999px",
              background: "#131416",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              color: "#f5f4ee",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "13.5px",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "inset 0 -10px 20px -12px rgba(20, 184, 166, 0.5)",
            }}
          >
            {project.demoUrl?.endsWith(".pdf") ? "Inspect Document" : "Launch Preview"}
            <ArrowUpRight size={15} color="#5eead4" />
          </motion.button>

          {project.slug && (
            <Link
              href={`/projects/${project.slug}`}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(245, 244, 238, 0.55)",
                textDecoration: "none",
                borderBottom: "1px solid rgba(20, 184, 166, 0.35)",
                paddingBottom: "3px",
              }}
            >
              Case Study →
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ─── Project Modal ─── */
function ProjectModal({ project, onClose }) {
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(10,10,11,0.94)",
        backdropFilter: "blur(20px)",
      }}
      className="project-modal-container"
    >
      <style>{`
        .project-modal-container { position: relative; }
        .project-modal-details { 
          position: absolute; top: 0; right: 0; bottom: 0; 
          width: 420px; z-index: 500; 
          background: #0d0e10; border-left: 1px solid rgba(255,255,255,0.08); 
          display: flex; flex-direction: column; 
          box-shadow: -20px 0 50px rgba(0,0,0,0.55);
        }
        @media (max-width: 1024px) {
          .project-modal-details { width: 100%; border-left: none; }
          .project-modal-header { padding: 24px !important; }
        }
      `}</style>

      <div className="project-modal-iframe-container" style={{ position: "relative", width: "100%", height: "100%" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12px",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          Loading environment...
        </div>
        <iframe
          src={project.demoUrl}
          title={project.title}
          style={{ position: "relative", zIndex: 2, width: "100%", height: "100%", border: "none", background: "white" }}
        />

        {/* Top-Right Close Button */}
        <button
          onClick={onClose}
          aria-label="Close preview"
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            zIndex: 1000,
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            background: "rgba(10,10,11,0.82)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.16)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <X size={20} />
        </button>

        {/* Toggle Button for Details */}
        <button
          onClick={() => setShowInfo(!showInfo)}
          style={{
            position: "absolute",
            bottom: "28px",
            right: "28px",
            zIndex: 1000,
            padding: "13px 22px",
            background: "rgba(10,10,11,0.86)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(20,184,166,0.4)",
            borderRadius: "999px",
            color: "white",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "13.5px",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          {showInfo ? <X size={16} /> : "Project Brief"}
        </button>
      </div>

      <AnimatePresence>
        {showInfo && (
          <motion.div
            className="project-modal-details"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div
              className="project-modal-header"
              style={{
                padding: "28px 32px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  color: "#14b8a6",
                  textTransform: "uppercase",
                }}
              >
                Project {project.num}
              </div>
              <button
                onClick={onClose}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div
              className="project-modal-content"
              style={{ padding: "32px", overflowY: "auto", flex: 1 }}
            >
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(24px, 2.4vw, 34px)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: "#f5f4ee",
                  marginBottom: "16px",
                  letterSpacing: "-0.03em",
                }}
              >
                {project.title.replace(/\n/g, " ")}
              </h2>

              {project.demoUrl && (
                <div style={{ marginBottom: "28px" }}>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "12px 22px",
                      background: "#0d9488",
                      borderRadius: "999px",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "13.5px",
                      fontWeight: 600,
                      color: "white",
                      textDecoration: "none",
                    }}
                  >
                    {project.demoUrl.endsWith(".pdf") ? "Open Document" : "Visit Live Site"}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              )}

              <div style={{ height: "1px", background: "rgba(255,255,255,0.08)", margin: "0 0 28px" }} />
              <BriefRenderer sections={project.briefSections || []} />

              <div style={{ marginTop: "36px" }}>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    color: "rgba(255,255,255,0.35)",
                    textTransform: "uppercase",
                    marginBottom: "14px",
                  }}
                >
                  Tech Stack
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {(project.tech || []).map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "6px 12px",
                        background: "rgba(20,184,166,0.08)",
                        border: "1px solid rgba(20,184,166,0.25)",
                        borderRadius: "999px",
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "12px",
                        color: "rgba(245,244,238,0.85)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Main Section ─── */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [allProjects, setAllProjects] = useState(projects);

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
          href: "#",
          type: row.type === "v" ? "v" : "h",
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

  return (
    <section
      id="projects"
      style={{
        position: "relative",
        padding: "120px clamp(24px, 5vw, 64px) 150px",
        overflow: "hidden",
        backgroundColor: "#0a0a0b",
      }}
    >
      {/* Atmospheric Section Glow */}
      <div
        style={{
          position: "absolute",
          top: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "680px",
          height: "260px",
          background: "radial-gradient(ellipse, rgba(20, 184, 166, 0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#14b8a6",
            marginBottom: "18px",
          }}
        >
          01 — Selected Work
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(34px, 5.4vw, 76px)",
            letterSpacing: "-0.04em",
            color: "#f5f4ee",
            lineHeight: 1.02,
            marginBottom: "84px",
            maxWidth: "820px",
          }}
        >
          Engineering{" "}
          <span
            style={{
              fontFamily: "'Newsreader', serif",
              fontStyle: "italic",
              fontWeight: 300,
              color: "rgba(245, 244, 238, 0.45)",
            }}
          >
            meets craft.
          </span>
        </motion.h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "clamp(64px, 9vw, 120px)" }}>
          {allProjects.map((project, i) => (
            <ProjectRow
              key={`${project.num}-${project.title}`}
              project={project}
              index={i}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
