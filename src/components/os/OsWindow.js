"use client";

import { motion } from "framer-motion";
import { X, Minus, ArrowLeft, Maximize2, Minimize2 } from "lucide-react";

const SPRING = { type: "spring", stiffness: 320, damping: 30 };

export default function OsWindow({
  id,
  title,
  subtitle,
  children,
  isActive,
  zIndex,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  isMinimized = false,
  isMaximized = false,
  initialPos = { x: 0, y: 0 },
  width = "640px",
  maxHeight = "76vh",
  isDark = false,
  isMobile = false,
  dragConstraintsRef,
}) {
  const bg = isDark ? "#141513" : "#F5F2EB";
  const surface = isDark ? "#1C1D1A" : "#EBE6DA";
  const ink = isDark ? "#ECE9DF" : "#1B1A17";
  const muted = isDark ? "rgba(236, 233, 223, 0.55)" : "rgba(27, 26, 23, 0.55)";
  const border = isDark ? "#3A3933" : "#1B1A17";
  const shadow = isDark
    ? "4px 4px 0px #000000, 0 24px 50px rgba(0,0,0,0.6)"
    : "4px 4px 0px #1B1A17, 0 18px 40px rgba(27,26,23,0.12)";

  const pinstripe = isDark
    ? "repeating-linear-gradient(to bottom, rgba(236,233,223,0.14) 0px, rgba(236,233,223,0.14) 1px, transparent 1px, transparent 3px)"
    : "repeating-linear-gradient(to bottom, rgba(27,26,23,0.18) 0px, rgba(27,26,23,0.18) 1px, transparent 1px, transparent 3px)";

  return (
    <motion.section
      id={`window-${id}`}
      className={`os-window ${isMaximized ? "is-max" : ""}`}
      drag={!isMobile && !isMaximized}
      dragMomentum={false}
      dragElastic={0.04}
      dragConstraints={dragConstraintsRef}
      onPointerDown={onFocus}
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={isMaximized ? { opacity: 1, scale: 1, x: 0, y: 0 } : { opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 12 }}
      transition={SPRING}
      style={{
        position: isMobile ? "fixed" : "absolute",
        left: isMobile ? "12px" : `min(${initialPos.x}px, max(100px, calc(100vw - ${width} - 16px)))`,
        right: isMobile ? "12px" : undefined,
        top: isMobile ? "44px" : initialPos.y,
        width: isMobile ? "auto" : width,
        maxWidth: isMobile ? "none" : "calc(100vw - 32px)",
        height: isMobile ? "calc(100dvh - 122px)" : undefined,
        maxHeight: isMobile ? "none" : `min(${maxHeight}, calc(100dvh - ${initialPos.y + 70}px))`,
        zIndex: isMobile ? 1000 : zIndex,
        background: bg,
        color: ink,
        border: `1.5px solid ${border}`,
        borderRadius: "8px",
        boxShadow: isActive ? shadow : isDark ? "2px 2px 0px #000" : "2px 2px 0px #1B1A17",
        display: isMinimized ? "none" : "flex",
        flexDirection: "column",
        overflow: "hidden",
        ...(isMaximized && !isMobile ? {
          left: 0, top: 34, width: "100vw", maxWidth: "none",
          height: "calc(100dvh - 34px - var(--os-taskbar-h, 54px))", maxHeight: "none", borderRadius: 0,
        } : null),
      }}
    >
      {/* Classic OS Title Bar */}
      <div
        className="os-window-bar"
        style={{
          height: "36px",
          padding: "0 10px",
          background: surface,
          borderBottom: `1.5px solid ${border}`,
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: isMobile ? "default" : "grab",
          userSelect: "none",
          flexShrink: 0,
        }}
      >
        {/* Window Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose?.();
            }}
            aria-label={isMobile ? "Back to home" : `Close ${title}`}
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "3px",
              border: `1.5px solid ${border}`,
              background: isDark ? "#2A2924" : "#F5F2EB",
              color: ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              padding: 0,
            }}
          >
            {isMobile ? <ArrowLeft size={16} /> : <X size={9} strokeWidth={2.5} />}
          </button>
          {!isMobile && onMinimize && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onMinimize();
              }}
              aria-label={`Minimize ${title}`}
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "3px",
                border: `1.5px solid ${border}`,
                background: isDark ? "#2A2924" : "#F5F2EB",
                color: ink,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <Minus size={9} strokeWidth={2.5} />
            </button>
          )}
          {!isMobile && onToggleMaximize && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMaximize();
              }}
              aria-label={isMaximized ? `Restore ${title}` : `Maximise ${title}`}
              style={{
                width: "18px", height: "18px", borderRadius: "3px", border: `1.5px solid ${border}`,
                background: isDark ? "#2A2924" : "#F5F2EB", color: ink, display: "flex",
                alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0,
              }}
            >
              {isMaximized ? <Minimize2 size={8} strokeWidth={2.5} /> : <Maximize2 size={8} strokeWidth={2.5} />}
            </button>
          )}
        </div>

        {/* Left Pinstripe */}
        <div style={{ flex: 1, height: "11px", backgroundImage: isActive ? pinstripe : "none" }} />

        {/* Centered Title */}
        <div
          className="os-window-title"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: isActive ? ink : muted,
            whiteSpace: "nowrap",
          }}
        >
          <span>{title}</span>
          {subtitle && (
            <span style={{ fontSize: "10px", fontWeight: 400, color: muted }}>
              — {subtitle}
            </span>
          )}
        </div>

        {/* Right Pinstripe */}
        <div style={{ flex: 1, height: "11px", backgroundImage: isActive ? pinstripe : "none" }} />
      </div>

      {/* Window Body */}
      <div
        style={{
          overflowY: "auto",
          overflowX: "hidden",
          flex: 1,
          minHeight: 0,
        }}
      >
        {children}
      </div>
    </motion.section>
  );
}
