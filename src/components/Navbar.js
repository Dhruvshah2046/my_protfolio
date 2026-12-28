"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navItems = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#skills" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: scrolled ? "14px clamp(24px, 4vw, 48px)" : "24px clamp(24px, 4vw, 48px)",
        background: scrolled ? "rgba(10, 10, 11, 0.78)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.06)" : "1px solid transparent",
        transition: "padding 0.4s cubic-bezier(0.22, 1, 0.36, 1), background 0.4s ease, border-color 0.4s ease",
      }}
    >
      {/* Editorial Wordmark */}
      <a
        href="#"
        style={{
          display: "inline-flex",
          alignItems: "baseline",
          gap: "4px",
          textDecoration: "none",
          color: "#f5f4ee",
        }}
      >
        <span
          style={{
            fontFamily: "'Newsreader', serif",
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "22px",
            letterSpacing: "-0.02em",
          }}
        >
          dhruv
        </span>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "-0.02em",
            color: "rgba(245, 244, 238, 0.55)",
          }}
        >
          shah
        </span>
        <span
          style={{
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            background: "#14b8a6",
            marginLeft: "2px",
            boxShadow: "0 0 10px rgba(20, 184, 166, 0.7)",
          }}
        />
      </a>

      {/* Desktop Navigation */}
      <div
        className="nav-links"
        onMouseLeave={() => setHovered(null)}
        style={{ gap: "8px" }}
      >
        {navItems.map(({ label, href }) => {
          const isHovered = hovered === label;
          return (
            <a
              key={label}
              href={href}
              onMouseEnter={() => setHovered(label)}
              style={{
                position: "relative",
                padding: "8px 14px",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: isHovered ? "#f5f4ee" : "rgba(245, 244, 238, 0.55)",
                textDecoration: "none",
                transition: "color 0.25s ease",
              }}
            >
              {isHovered && (
                <motion.span
                  layoutId="nav-pill"
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "999px",
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    zIndex: -1,
                  }}
                />
              )}
              {label}
            </a>
          );
        })}
      </div>

      {/* Mobile CTA */}
      <a
        href="#contact"
        className="nav-cta"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "11px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#f5f4ee",
          background: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          padding: "8px 16px",
          borderRadius: "999px",
          textDecoration: "none",
        }}
      >
        Contact
      </a>
    </motion.nav>
  );
}
