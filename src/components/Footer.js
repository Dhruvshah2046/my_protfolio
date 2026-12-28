"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail, FileText, ArrowUp } from "lucide-react";

const dockItems = [
  {
    label: "GitHub",
    href: "https://github.com/Dhruvshah2046",
    icon: <FaGithub size={18} />,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dhruvshah-dev",
    icon: <FaLinkedinIn size={18} />,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:dhruvshah0420@gmail.com",
    icon: <Mail size={18} />,
    external: false,
  },
  {
    label: "Projects",
    href: "#projects",
    icon: <FileText size={18} />,
    external: false,
  },
  {
    label: "Top",
    href: "#",
    icon: <ArrowUp size={18} />,
    external: false,
  },
];

function DockIcon({ item, mouseX }) {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [44, 60, 44]);
  const width = useSpring(widthSync, { mass: 0.12, stiffness: 220, damping: 18 });

  return (
    <motion.a
      ref={ref}
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      aria-label={item.label}
      title={item.label}
      style={{
        width,
        height: width,
        borderRadius: "14px",
        background: "rgba(255, 255, 255, 0.04)",
        border: "1px solid rgba(255, 255, 255, 0.09)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#f5f4ee",
        textDecoration: "none",
        flexShrink: 0,
      }}
      whileHover={{
        backgroundColor: "rgba(20, 184, 166, 0.16)",
        borderColor: "rgba(20, 184, 166, 0.4)",
      }}
      whileTap={{ scale: 0.94 }}
    >
      {item.icon}
    </motion.a>
  );
}

export default function Footer() {
  const mouseX = useMotionValue(Infinity);

  return (
    <footer
      style={{
        position: "relative",
        borderTop: "1px solid rgba(255, 255, 255, 0.06)",
        padding: "72px clamp(24px, 5vw, 64px) 56px",
        background: "#0a0a0b",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "32px",
      }}
    >
      {/* Horizon Glow */}
      <div
        style={{
          position: "absolute",
          bottom: "-90px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "560px",
          height: "200px",
          background: "radial-gradient(ellipse, rgba(20, 184, 166, 0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* macOS-style Magnifying Dock */}
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          alignItems: "flex-end",
          gap: "12px",
          padding: "10px 14px",
          height: "68px",
          borderRadius: "20px",
          background: "rgba(19, 20, 22, 0.85)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.09)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
        }}
      >
        {dockItems.map((item) => (
          <DockIcon key={item.label} item={item} mouseX={mouseX} />
        ))}
      </motion.div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div
          style={{
            fontFamily: "'Newsreader', serif",
            fontStyle: "italic",
            fontSize: "20px",
            color: "#5eead4",
          }}
        >
          Dhruv Shah
        </div>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(245, 244, 238, 0.3)",
          }}
        >
          © {new Date().getFullYear()} Dhruv Shah — Engineered with Next.js &amp; Framer Motion
        </span>
      </div>
    </footer>
  );
}
