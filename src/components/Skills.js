"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import { FaCodeBranch } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { TbApi } from "react-icons/tb";

const EASE = [0.22, 1, 0.36, 1];

const iconMap = {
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

const categories = [
  {
    id: "All",
    label: "All",
    items: [
      { name: "Next.js", group: "Frontend" },
      { name: "React", group: "Frontend" },
      { name: "TypeScript", group: "Frontend" },
      { name: "Framer Motion", group: "Motion" },
      { name: "Three.js", group: "3D / WebGL" },
      { name: "Node.js", group: "Backend" },
      { name: "PostgreSQL", group: "Database" },
      { name: "MongoDB", group: "Database" },
      { name: "Python", group: "AI / Vision" },
      { name: "OpenCV", group: "AI / Vision" },
      { name: "Figma", group: "Design" },
      { name: "Docker", group: "Infra" },
    ],
  },
  {
    id: "Frontend",
    label: "Frontend & 3D",
    items: [
      { name: "Next.js", group: "Framework" },
      { name: "React", group: "UI Library" },
      { name: "TypeScript", group: "Language" },
      { name: "Framer Motion", group: "Motion" },
      { name: "Three.js", group: "WebGL" },
    ],
  },
  {
    id: "Backend",
    label: "Backend & AI",
    items: [
      { name: "Node.js", group: "Runtime" },
      { name: "PostgreSQL", group: "Relational" },
      { name: "MongoDB", group: "NoSQL" },
      { name: "REST", group: "APIs" },
      { name: "Python", group: "AI / Edge" },
      { name: "OpenCV", group: "Vision" },
    ],
  },
  {
    id: "Design",
    label: "Design & Infra",
    items: [
      { name: "Figma", group: "Prototyping" },
      { name: "Design Systems", group: "UI Architecture" },
      { name: "Git", group: "Versioning" },
      { name: "Vercel", group: "Deployment" },
      { name: "Docker", group: "Containers" },
      { name: "CI/CD", group: "Automation" },
    ],
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("All");
  const current = categories.find((c) => c.id === activeTab) || categories[0];

  return (
    <section
      id="skills"
      style={{
        position: "relative",
        padding: "120px clamp(24px, 5vw, 64px)",
        overflow: "hidden",
        background: "#0a0a0b",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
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
          03 — Stack &amp; Capabilities
        </motion.div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "28px",
            marginBottom: "56px",
          }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(32px, 5vw, 68px)",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              color: "#f5f4ee",
              margin: 0,
            }}
          >
            Tools &amp;{" "}
            <span
              style={{
                fontFamily: "'Newsreader', serif",
                fontStyle: "italic",
                fontWeight: 300,
                color: "rgba(245, 244, 238, 0.42)",
              }}
            >
              technologies
            </span>
          </motion.h2>

          {/* layoutId Tab Switcher */}
          <div
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              gap: "6px",
              padding: "5px",
              borderRadius: "999px",
              background: "#131416",
              border: "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            {categories.map((cat) => {
              const isActive = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  style={{
                    position: "relative",
                    padding: "9px 18px",
                    borderRadius: "999px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: isActive ? "#0a0a0b" : "rgba(245, 244, 238, 0.6)",
                    cursor: "pointer",
                    zIndex: 1,
                    transition: "color 0.25s ease",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "999px",
                        background: "#f5f4ee",
                        zIndex: -1,
                      }}
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Capability Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "14px",
            }}
          >
            {current.items.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.025, ease: EASE }}
                whileHover={{ y: -3, borderColor: "rgba(20, 184, 166, 0.35)" }}
                style={{
                  padding: "22px 24px",
                  borderRadius: "14px",
                  background: "#121316",
                  border: "1px solid rgba(255, 255, 255, 0.07)",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  transition: "border-color 0.25s ease",
                }}
              >
                <span
                  style={{
                    fontSize: "22px",
                    color: "#5eead4",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "rgba(20, 184, 166, 0.08)",
                    border: "1px solid rgba(20, 184, 166, 0.16)",
                    flexShrink: 0,
                  }}
                >
                  {iconMap[item.name]}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "#f5f4ee",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "10px",
                      color: "rgba(245, 244, 238, 0.42)",
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      marginTop: "3px",
                    }}
                  >
                    {item.group}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
