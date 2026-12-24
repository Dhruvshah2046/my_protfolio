"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import { projects } from "@/data/projects";
import Link from "next/link";

/* ─── Brief Renderer ─── */
function BriefRenderer({ sections }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {sections.map((section, i) => (
        <div key={i}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#14b8a6",
            marginBottom: "10px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}>
            <span style={{ color: "rgba(20,184,166,0.5)", fontSize: "9px" }}>▸</span>
            {section.title}
          </div>
          <p style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "14.5px",
            lineHeight: 1.75,
            color: "rgba(255,255,255,0.58)",
            margin: 0,
          }}>
            {section.body}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ─── Tilt effect hook ─── */
function useTilt(ref) {
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glare, setGlare] = useState({ opacity: 0, rotate: 180 });

  const onMove = useCallback((e) => {
    if (!ref.current || window.innerWidth <= 1024) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 10;
    const rotateY = (x - 0.5) * 10;
    const angle = Math.atan2(
      e.clientX - (rect.left + rect.width / 2),
      -(e.clientY - (rect.top + rect.height / 2))
    ) * (180 / Math.PI);
    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02,1.02,1.02)`);
    setGlare({ opacity: 0.15, rotate: angle });
  }, [ref]);

  const onLeave = useCallback(() => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setGlare({ opacity: 0, rotate: 180 });
  }, []);

  return { transform, glare, onMove, onLeave };
}

/* ─── Single Project Card ─── */
function ProjectCard({ project, index, onSelect }) {
  const ref = useRef(null);
  const tiltRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasPerspective, setHasPerspective] = useState(false);

  useEffect(() => {
    if (window.innerWidth > 1024) setHasPerspective(true);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallaxOffset = index % 2 === 0 ? 40 : -40;
  const y = useTransform(scrollYProgress, [0, 1], [parallaxOffset, -parallaxOffset]);
  const smoothY = useSpring(y, { stiffness: 90, damping: 20 });
  const { transform, glare, onMove, onLeave } = useTilt(tiltRef);
  const isVertical = project.type === "v";
  const imgAspect = isVertical ? "3/4" : "16/10";

  return (
    <motion.div
      ref={ref}
      className="project-card-wrapper"
      style={{ width: project.colWidth, y: smoothY }}
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0, transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 } }}
      viewport={{ once: true, margin: "-5%" }}
    >
      <div
        ref={tiltRef}
        className="project-tilt-container view-trigger"
        onMouseMove={(e) => { onMove(e); setIsHovered(true); }}
        onMouseLeave={() => { onLeave(); setIsHovered(false); }}
        style={{
          position: "relative",
          marginTop: `${project.mt}px`,
          marginLeft: `${project.ml}px`,
          width: "100%",
          willChange: "transform",
          transform,
          transition: "transform 0.4s cubic-bezier(0.23,1,0.32,1)",
          cursor: "pointer",
          perspective: hasPerspective ? "1000px" : "none",
        }}
      >
        <div style={{ position: "relative", overflow: "hidden", borderRadius: "2px" }}>
          <motion.div
            onClick={() => onSelect(project)}
            style={{ display: "block" }}
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          >
            <div style={{ width: "100%", aspectRatio: imgAspect, overflow: "hidden", background: "#141418" }}>
              <img
                src={project.img || "/images/sync-cover.png"}
                alt={project.title.replace(/\n/g, " ")}
                loading="lazy"
                decoding="async"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "filter 0.4s ease",
                  filter: isHovered ? "brightness(1.1)" : "brightness(0.85)",
                }}
              />
            </div>
          </motion.div>
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 50%)",
            pointerEvents: "none",
            opacity: isHovered ? 0 : 1,
            transition: "opacity 0.4s ease",
          }} />
        </div>

        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "hidden", pointerEvents: "none" }}>
          <div style={{
            position: "absolute", top: "50%", left: "50%", width: "150%", height: "150%",
            backgroundImage: "radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)",
            transform: `rotate(${glare.rotate}deg) translate(-50%, -50%)`,
            opacity: glare.opacity,
            transition: "opacity 0.3s ease",
          }} />
        </div>

        <div style={{ marginTop: "16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <h3 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: "clamp(15px, 1.6vw, 20px)",
              letterSpacing: "-0.01em",
              color: isHovered ? "white" : "rgba(255,255,255,0.65)",
              lineHeight: 1.2, margin: 0, whiteSpace: "pre-line",
              transition: "color 0.3s ease",
            }}>
              {project.title}
            </h3>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: isHovered ? "#14b8a6" : "rgba(255,255,255,0.2)",
              letterSpacing: "0.1em",
              transition: "color 0.3s ease",
              flexShrink: 0, marginLeft: "12px",
            }}>
              {project.num}
            </span>
          </div>
          {project.slug && (
            <Link href={`/projects/${project.slug}`} style={{ color: "#83e6d6", fontSize: "14px", display: "inline-block", marginTop: "10px", textDecoration: "underline" }}>
              Read {project.title.replace(/\n/g, " ")} case study
            </Link>
          )}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isHovered ? { scaleX: 1 } : { scaleX: 0 }}
            style={{ transformOrigin: "left" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ height: "1px", background: "rgba(20,184,166,0.4)", marginTop: "10px" }} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Project Modal ─── */
function ProjectModal({ project, onClose }) {
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(10,10,10,0.95)",
        backdropFilter: "blur(20px)",
      }}
      className="project-modal-container"
    >
      <style>{`
        .project-modal-container { position: relative; }
        .project-modal-details { 
          position: absolute; top: 0; right: 0; bottom: 0; 
          width: 400px; z-index: 500; 
          background: #0a0a0a; border-left: 1px solid rgba(255,255,255,0.1); 
          display: flex; flex-direction: column; 
          box-shadow: -20px 0 50px rgba(0,0,0,0.5);
        }
        @media (max-width: 1024px) {
          .project-modal-details { width: 100%; border-left: none; }
          .project-modal-header { padding: 24px !important; }
        }
      `}</style>

      <div className="project-modal-iframe-container" style={{ position: "relative", width: "100%", height: "100%" }}>
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "12px", color: "rgba(255,255,255,0.4)",
        }}>
          Loading environment...
        </div>
        <iframe
          src={project.demoUrl}
          title={project.title}
          style={{ position: "relative", zIndex: 2, width: "100%", height: "100%", border: "none", background: "white" }}
        />
        
        {/* Toggle Button for Details */}
        <button
          onClick={() => setShowInfo(!showInfo)}
          style={{
            position: "absolute",
            bottom: "32px",
            right: "32px",
            zIndex: 1000,
            padding: "16px 24px",
            background: "rgba(10,10,10,0.8)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(20,184,166,0.4)",
            borderRadius: "100px",
            color: "white",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.borderColor = "#14b8a6"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "rgba(20,184,166,0.4)"; }}
        >
          {showInfo ? <X size={18} /> : "Project Info"}
          {!showInfo && <span style={{ opacity: 0.6 }}>ℹ</span>}
        </button>

      </div>

      <AnimatePresence>
        {showInfo && (
          <motion.div
            className="project-modal-details"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            style={{ background: "#0a0a0a", position: "absolute", top: 0, right: 0, bottom: 0 }}
          >
        <div className="mobile-handle" style={{
          display: "none", width: "36px", height: "4px", 
          background: "rgba(255,255,255,0.15)", borderRadius: "2px",
          margin: "12px auto 0", flexShrink: 0
        }} />
        <div 
          className="project-modal-header"
          style={{
            padding: "32px",
            display: "flex", justifyContent: "space-between", alignItems: "flex-start",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            flexShrink: 0,
          }}
        >
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px", letterSpacing: "0.2em",
            color: "#14b8a6", textTransform: "uppercase",
          }}>
            Project {project.num}
          </div>
          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "50%", width: "48px", height: "48px",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", cursor: "pointer",
              transition: "background 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "scale(1.05)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.transform = "scale(1)"; }}
          >
            <X size={24} />
          </button>
        </div>

        <div 
          className="project-modal-content"
          style={{ padding: "clamp(24px, 4vw, 40px) clamp(20px, 3vw, 32px)", overflowY: "auto", flex: 1 }}
        >
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(28px, 2.6vw, 44px)",
            fontWeight: 800, lineHeight: 1.1,
            color: "white", marginBottom: "8px",
            whiteSpace: "pre-line", letterSpacing: "-0.03em",
          }}>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#14b8a6"}
              onMouseLeave={(e) => e.currentTarget.style.color = "inherit"}
            >
              {project.title}
            </a>
          </h2>

          {project.demoUrl && (
            <div style={{ marginBottom: "32px" }}>
              <a 
                href={project.demoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "14px 28px",
                  background: "#087f78",
                  border: "none",
                  borderRadius: "100px",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "white",
                  textDecoration: "none",
                  transition: "all 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
                  boxShadow: "0 10px 25px rgba(20,184,166,0.4)",
                }}
                onMouseEnter={(e) => { 
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 15px 35px rgba(20,184,166,0.5)";
                }}
                onMouseLeave={(e) => { 
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 25px rgba(20,184,166,0.4)";
                }}
              >
                {project.demoUrl.endsWith(".pdf") ? "Open Document" : "Visit Live Site"}
                <span style={{ fontSize: "16px" }}>↗</span>
              </a>
            </div>
          )}

          <div style={{ height: "1px", background: "rgba(20,184,166,0.15)", margin: "0 0 32px" }} />

          <BriefRenderer sections={project.briefSections} />

          <div style={{ marginTop: "40px" }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px", letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.3)", textTransform: "uppercase",
              marginBottom: "16px",
            }}>
              Tech Stack
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {project.tech.map(t => (
                <div key={t} style={{
                  padding: "6px 14px",
                  background: "rgba(20,184,166,0.1)",
                  border: "1px solid rgba(20,184,166,0.3)",
                  borderRadius: "100px",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "13px", color: "rgba(255,255,255,0.8)",
                }}>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div style={{ height: "48px" }} />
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
          colWidth: "45%",
          mt: idx % 2 === 0 ? 60 : 120,
          ml: idx % 2 === 0 ? 0 : 60,
          briefSections: [
            { title: "Overview", body: row.overview || `Live web project: ${row.title}` },
          ],
          demoUrl: row.demo_url || "#",
          tech: Array.isArray(row.tech) ? row.tech : [],
        }));
        setAllProjects([...projects, ...dynamicProjects]);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  return (
    <section id="projects" style={{ position: "relative", padding: "140px 0 200px", overflow: "hidden", backgroundColor: "#0a0a0a" }}>
      <div className="section-rail" style={{ position: "absolute", left: "24px", top: 0, bottom: 0, width: "1px", background: "linear-gradient(transparent, rgba(20,184,166,0.2) 15%, rgba(20,184,166,0.2) 85%, transparent)", pointerEvents: "none" }} />
      <motion.div
        className="section-rail"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "backOut" }}
        style={{ position: "absolute", left: "17px", top: "140px", width: "15px", height: "15px", border: "1px solid rgba(20,184,166,0.6)", borderRadius: "50%", zIndex: 5 }}
      >
        <div style={{ position: "absolute", inset: "4px", background: "#087f78", borderRadius: "50%", boxShadow: "0 0 15px rgba(20,184,166,1)" }} />
      </motion.div>

      <div className="section-inner" style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", marginBottom: "24px", display: "flex", alignItems: "center", gap: "8px" }}
        >
          Work <span style={{ color: "#14b8a6", fontWeight: 700 }}>/&gt;</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 400, fontSize: "clamp(22px, 4vw, 42px)", letterSpacing: "-0.03em", color: "rgba(255,255,255,0.6)", lineHeight: 1.2, marginBottom: "80px", maxWidth: "680px" }}
        >
          Pushing boundaries through{" "}
          <span style={{ color: "white" }}>digital experiences</span>{" "}
          and engineering excellence.
        </motion.h2>
      </div>

      <div className="projects-grid">
        {allProjects.map((project, i) => (
          <ProjectCard key={`${project.num}-${project.title}`} project={project} index={i} onSelect={setSelectedProject} />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}