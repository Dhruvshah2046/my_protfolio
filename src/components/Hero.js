"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { ArrowDownRight, RotateCw } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

function MaskedLine({ children, delay = 0 }) {
  return (
    <span style={{ display: "block", overflow: "hidden" }}>
      <motion.span
        style={{ display: "block" }}
        initial={{ y: "105%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function InteractiveDossierCard() {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(180);
  const spotY = useMotionValue(180);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 28 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${spotX}px ${spotY}px, rgba(20, 184, 166, 0.16), transparent 70%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.innerWidth <= 900) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
    rotateX.set((0.5 - py) * 10);
    rotateY.set((px - 0.5) * 10);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
      style={{ perspective: "1400px", width: "100%", maxWidth: "400px", justifySelf: "end" }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setFlipped((f) => !f)}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          cursor: "pointer",
          position: "relative",
          width: "100%",
          minHeight: "430px",
        }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 26 }}
          style={{
            transformStyle: "preserve-3d",
            position: "relative",
            width: "100%",
            minHeight: "430px",
          }}
        >
          {/* FRONT */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              borderRadius: "20px",
              background: "linear-gradient(160deg, #141518 0%, #0d0e10 100%)",
              border: "1px solid rgba(255, 255, 255, 0.09)",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflow: "hidden",
              boxShadow: "0 30px 80px rgba(0, 0, 0, 0.55)",
            }}
          >
            <motion.div
              style={{
                position: "absolute",
                inset: 0,
                background: spotlight,
                pointerEvents: "none",
              }}
            />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(245, 244, 238, 0.45)",
                }}
              >
                Dossier — 01
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  color: "#14b8a6",
                  letterSpacing: "0.08em",
                }}
              >
                <RotateCw size={11} />
                Flip
              </span>
            </div>

            <div style={{ position: "relative", margin: "28px 0" }}>
              <div
                style={{
                  fontFamily: "'Newsreader', serif",
                  fontStyle: "italic",
                  fontSize: "clamp(34px, 3.6vw, 44px)",
                  fontWeight: 400,
                  lineHeight: 1.05,
                  color: "#f5f4ee",
                  letterSpacing: "-0.02em",
                }}
              >
                Dhruv Shah
              </div>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  color: "rgba(245, 244, 238, 0.55)",
                  marginTop: "10px",
                  lineHeight: 1.6,
                }}
              >
                Full-Stack Engineer &amp; Creative Technologist building high-craft web products, 3D interfaces, and edge AI systems.
              </div>
            </div>

            <div
              style={{
                position: "relative",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                paddingTop: "18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", color: "#f5f4ee" }}>
                  20+
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "rgba(245,244,238,0.4)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                  Shipped Builds
                </div>
              </div>
              <div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", color: "#14b8a6" }}>
                  3+ yrs
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "rgba(245,244,238,0.4)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                  Engineering
                </div>
              </div>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid rgba(20, 184, 166, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#14b8a6",
                }}
              >
                <ArrowDownRight size={16} />
              </div>
            </div>
          </div>

          {/* BACK */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              borderRadius: "20px",
              background: "linear-gradient(160deg, #111617 0%, #0b0d0e 100%)",
              border: "1px solid rgba(20, 184, 166, 0.25)",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 30px 80px rgba(0, 0, 0, 0.55)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#14b8a6",
                }}
              >
                Core Capabilities
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  color: "rgba(245, 244, 238, 0.45)",
                }}
              >
                <RotateCw size={11} />
                Back
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { label: "Frontend & Motion", value: "Next.js, React, Framer Motion, Three.js" },
                { label: "Backend & Data", value: "TypeScript, GraphQL, PostgreSQL, Node.js" },
                { label: "AI & Computer Vision", value: "Python, YOLOv8, OpenCV, MediaPipe" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    paddingBottom: "12px",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "10px",
                      color: "rgba(245, 244, 238, 0.42)",
                      textTransform: "uppercase",
                      letterSpacing: "0.14em",
                      marginBottom: "4px",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "#f5f4ee",
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(e) => e.stopPropagation()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "12px 18px",
                borderRadius: "999px",
                background: "rgba(20, 184, 166, 0.14)",
                border: "1px solid rgba(20, 184, 166, 0.35)",
                color: "#f5f4ee",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Start a conversation
              <ArrowDownRight size={15} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      className="hero-section"
      style={{
        minHeight: "100vh",
        padding: "120px clamp(24px, 5vw, 64px) 80px",
        position: "relative",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "#0a0a0b",
      }}
    >
      {/* Atmospheric Radial Spotlights */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            top: "-15%",
            right: "5%",
            width: "680px",
            height: "680px",
            background: "radial-gradient(circle, rgba(20, 184, 166, 0.13) 0%, rgba(20, 184, 166, 0.03) 45%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-20%",
            left: "-10%",
            width: "520px",
            height: "520px",
            background: "radial-gradient(circle, rgba(245, 244, 238, 0.04) 0%, transparent 65%)",
          }}
        />
      </div>

      <div
        className="hero-grid"
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.25fr 0.75fr",
          gap: "48px",
          alignItems: "center",
        }}
      >
        {/* Left Editorial Column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              marginBottom: "28px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#14b8a6",
                boxShadow: "0 0 10px #14b8a6",
              }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(245, 244, 238, 0.72)",
              }}
            >
              Available for select work
            </span>
          </motion.div>

          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(40px, 6.4vw, 88px)",
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              color: "#f5f4ee",
              margin: 0,
            }}
          >
            <MaskedLine delay={0.08}>Crafting</MaskedLine>
            <MaskedLine delay={0.16}>
              <span
                style={{
                  fontFamily: "'Newsreader', serif",
                  fontStyle: "italic",
                  fontWeight: 300,
                  color: "#5eead4",
                  fontSize: "1.06em",
                  letterSpacing: "-0.02em",
                }}
              >
                digital products
              </span>
            </MaskedLine>
            <MaskedLine delay={0.24}>with precision.</MaskedLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: EASE }}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(15px, 1.35vw, 18px)",
              color: "rgba(245, 244, 238, 0.56)",
              lineHeight: 1.65,
              maxWidth: "540px",
              marginTop: "28px",
              letterSpacing: "-0.01em",
            }}
          >
            Full-stack developer &amp; creative technologist engineering fast web platforms, interactive 3D experiences, and edge computer-vision systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.46, ease: EASE }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "16px",
              marginTop: "36px",
            }}
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 26px",
                borderRadius: "999px",
                background: "#131416",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                color: "#f5f4ee",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: "inset 0 -10px 22px -12px rgba(20, 184, 166, 0.55), 0 12px 30px rgba(0, 0, 0, 0.4)",
              }}
            >
              Selected Work
              <ArrowDownRight size={16} color="#5eead4" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ color: "#f5f4ee" }}
              style={{
                padding: "14px 18px",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(245, 244, 238, 0.55)",
                textDecoration: "none",
              }}
            >
              Get in touch →
            </motion.a>
          </motion.div>
        </div>

        {/* Right Interactive Centerpiece */}
        <InteractiveDossierCard />
      </div>
    </section>
  );
}
