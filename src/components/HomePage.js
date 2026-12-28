"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import { motion } from "framer-motion";

const CodeBiography = dynamic(() => import("@/components/CodeBiography"), { ssr: false });
const Skills = dynamic(() => import("@/components/Skills"));
const Contact = dynamic(() => import("@/components/Contact"));
const Footer = dynamic(() => import("@/components/Footer"));

function SectionLabel({ label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "11px",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "#14b8a6",
        marginBottom: "18px",
      }}
    >
      {label}
    </motion.div>
  );
}

function SectionHeading({ main, italic }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 900,
        fontSize: "clamp(32px, 7vw, 110px)",
        lineHeight: 1,
        letterSpacing: "-0.05em",
        color: "white",
        marginBottom: "60px",
      }}
    >
      {main}
      {italic && (
        <>
          <br />
          <span style={{
            fontFamily: "'Newsreader', serif",
            fontStyle: "italic",
            fontWeight: 300,
            color: "rgba(255,255,255,0.28)",
            fontSize: "0.72em",
            letterSpacing: "-0.02em",
          }}>
            {italic}
          </span>
        </>
      )}
    </motion.h2>
  );
}

export default function HomePage({ blogSection }) {
  return (
    <main style={{ background: "#0a0a0a", minHeight: "100vh" }}>
      <style>{`
        .about-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 70px; align-items: start; }
        .stats-row { display: flex; gap: 40px; }
        
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .project-case-row { grid-template-columns: 1fr !important; gap: 28px !important; }
          .project-case-media { order: 1 !important; transform: none !important; }
          .project-case-body { order: 2 !important; }
        }
        @media (max-width: 768px) {
          section { padding-left: 24px !important; padding-right: 24px !important; padding-top: 80px !important; padding-bottom: 80px !important; }
          .hero-section { min-height: auto !important; padding: 120px 24px 72px !important; align-items: flex-start !important; }
          .about-grid { display: flex; flex-direction: column; gap: 40px; }
          .stats-row { flex-wrap: wrap; gap: 24px; }
          .section-rail, .scroll-indicator { display: none !important; }
        }
      `}</style>
      <Navbar />

      {/* 1. HERO */}
      <Hero />

      {/* 2. WORK */}
      <Projects />

      {/* 3. ABOUT */}
      <section id="about" style={{ position: "relative", padding: "120px 48px 140px" }}>
        {/* Rail — hidden on mobile via CSS */}
        <div
          className="section-rail"
          style={{
            position: "absolute", left: "24px", top: 0, bottom: 0, width: "1px",
            background: "linear-gradient(transparent, rgba(20,184,166,0.2) 20%, rgba(20,184,166,0.2) 80%, transparent)",
            pointerEvents: "none",
          }}
        />
        <div
          className="section-rail"
          style={{
            position: "absolute", left: "17px", top: "120px",
            width: "15px", height: "15px",
            border: "1px solid rgba(20,184,166,0.6)", borderRadius: "50%",
          }}
        >
          <div style={{ position: "absolute", inset: "3px", background: "#087f78", borderRadius: "50%", boxShadow: "0 0 12px rgba(20,184,166,0.9)" }} />
        </div>

        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <SectionLabel label="02 — About" />
          <SectionHeading main="Who I am" italic="& what I do" />

          {/* about-grid toggles to block on mobile via CSS */}
          <div className="about-grid">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <CodeBiography />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
              style={{ paddingTop: "32px" }}
            >
              <p style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(15px, 1.5vw, 18px)",
                fontWeight: 500,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.65,
                marginBottom: "24px",
                letterSpacing: "-0.01em",
              }}>
                I am Dhruv Shah, a full-stack developer and creative technologist working across web applications, interactive 3D experiences, and computer vision.
              </p>
              <p style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(14px, 1.3vw, 16px)",
                color: "rgba(255,255,255,0.38)",
                lineHeight: 1.75,
                letterSpacing: "-0.01em",
              }}>
                My portfolio includes Epic Eats, a food delivery platform, Sync, a collaborative project management app, and Trafix, an edge AI traffic management project. I also build creative experiences with Three.js and computer vision tools with Python.
              </p>

              {/* Stats */}
              <div className="stats-row" style={{ marginTop: "48px", display: "flex", gap: "40px" }}>
                {[
                  { num: "3+", label: "Years exp." },
                  { num: "20+", label: "Projects" },
                  { num: "∞", label: "Curiosity" },
                ].map(({ num, label }) => (
                  <div key={label}>
                    <div style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 900,
                      fontSize: "clamp(28px, 3vw, 42px)",
                      letterSpacing: "-0.05em",
                      color: "white",
                      lineHeight: 1,
                    }}>
                      <span style={{ color: "#14b8a6" }}>{num}</span>
                    </div>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "10px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.3)",
                      marginTop: "8px",
                    }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. SKILLS */}
      <Skills />

      {/* Blog follows the tools and technologies section. */}
      {blogSection}

      {/* 5. CONTACT */}
      <Contact />

      <Footer />
    </main>
  );
}
