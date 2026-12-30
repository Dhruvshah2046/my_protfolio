"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Folder,
  FileText,
  Cpu,
  Mail,
  Terminal,
  BookOpen,
  Sun,
  Moon,
  X,
  ArrowUpRight,
  Gamepad2,
  Settings,
} from "lucide-react";
import OsWindow from "./OsWindow"
import PixelWorldWallpaper from "./PixelWorldWallpaper";
import { playInterfaceClick } from "./interfaceSound";
import { TileArcade, ScreenEffects } from "./ArcadeEffects";
import {
  WelcomeApp,
  FinderProjectsApp,
  AboutApp,
  StackApp,
  MailApp,
} from "./OsApps";
import OsTaskbar from "./OsTaskbar";
import PrivacyNotice from "./PrivacyNotice";
import OsSettingsApp, { DEFAULT_SETTINGS, WALLPAPERS } from "./SettingsApp";

const EASE = [0.22, 1, 0.36, 1];

const desktopIcons = [
  { id: "welcome", label: "Dhruv.sys", icon: Terminal },
  { id: "projects", label: "Projects", icon: Folder },
  { id: "about", label: "README.txt", icon: FileText },
  { id: "stack", label: "Stack.sys", icon: Cpu },
  { id: "journal", label: "Journal.app", icon: BookOpen },
  { id: "mail", label: "Mail.app", icon: Mail },
  { id: "arcade", label: "Arcade", icon: Gamepad2 },
  { id: "settings", label: "Settings", icon: Settings },
];

const taskbarApps = [
  { id: "projects", title: "Projects", iconKey: "projects", accent: "#ffd35a", pinned: true },
  { id: "about", title: "About", iconKey: "about", accent: "#38bdf8", pinned: true },
  { id: "mail", title: "Mail", iconKey: "contact", accent: "#4ee1d6", pinned: true },
  { id: "settings", title: "Settings", iconKey: "settings", accent: "#9aa3b8", pinned: true },
  { id: "welcome", title: "Dhruv.sys", iconKey: "terminal", accent: "#4ee1d6" },
  { id: "stack", title: "Stack", iconKey: "stack", accent: "#2dd4bf" },
  { id: "journal", title: "Journal", iconKey: "blog", accent: "#a78bfa" },
  { id: "arcade", title: "Arcade", iconKey: "game", accent: "#ff6f9c" },
];
const SETTINGS_KEY = "portfolio-settings";

export default function OsDesktop({ blogSection }) {
  const constraintsRef = useRef(null);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [minimized, setMinimized] = useState([]);
  const [maximized, setMaximized] = useState([]);
  const isDark = settings.theme === "dark";

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
      const next = { ...DEFAULT_SETTINGS, ...stored };
      if (!Array.isArray(stored.screensavers) && stored.screensaver) next.screensavers = stored.screensaver === "off" ? [] : [stored.screensaver];
      // Drop screensavers that no longer exist.
      const valid = next.screensavers.filter((id) => ["baseball", "cap", "phone", "headphones", "controller", "mug"].includes(id));
      if (next.screensavers.length && !valid.length) valid.push("baseball");
      next.screensavers = valid;
      setSettings(next);
    } catch {}
    setSettingsLoaded(true);
  }, []);

  useEffect(() => {
    if (!settingsLoaded) return;
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch {}
  }, [settings, settingsLoaded]);
  const [isMobile, setIsMobile] = useState(false);
  const [clock, setClock] = useState("");
  const [previewProject, setPreviewProject] = useState(null);
  const [saverActive, setSaverActive] = useState(false);
  const previousFocus = useRef(null);
  const startSaver = useCallback(() => {
    previousFocus.current = document.activeElement;
    setSaverActive(true);
  }, []);
  const dismissSaver = useCallback(() => {
    setSaverActive(false);
    const previous = previousFocus.current;
    if (previous instanceof HTMLElement && previous.isConnected) {
      requestAnimationFrame(() => previous.focus({ preventScroll: true }));
    }
    const url = new URL(window.location.href);
    if (url.searchParams.get("screensaver") === "preview") {
      url.searchParams.delete("screensaver");
      window.history.replaceState(window.history.state, "", url);
    }
  }, []);

  const [openWindows, setOpenWindows] = useState([]);
  const [zOrder, setZOrder] = useState(["about", "stack", "journal", "mail", "welcome", "projects"]);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 920;
      setIsMobile(mobile);
      if (mobile) setOpenWindows((prev) => prev.length > 1 ? [prev[prev.length - 1]] : prev);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  const focusWindow = (id) => {
    setZOrder((prev) => [...prev.filter((w) => w !== id), id]);
  };

  const openWindow = useCallback((id) => {
    setOpenWindows((prev) => window.innerWidth < 920 ? [id] : (prev.includes(id) ? prev : [...prev, id]));
    setMinimized((prev) => prev.filter((w) => w !== id));
    setZOrder((prev) => [...prev.filter((w) => w !== id), id]);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("screensaver") === "preview") startSaver();
    const workspace = params.get("workspace");
    if (["projects", "journal", "stack"].includes(workspace)) openWindow(workspace);
  }, [openWindow, startSaver]);

  const closeWindow = (id) => {
    setOpenWindows((prev) => prev.filter((w) => w !== id));
    setMinimized((prev) => prev.filter((w) => w !== id));
    setMaximized((prev) => prev.filter((w) => w !== id));
  };

  const minimizeWindow = (id) => setMinimized((prev) => prev.includes(id) ? prev : [...prev, id]);
  const toggleMaximize = (id) => {
    focusWindow(id);
    setMaximized((prev) => prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]);
  };

  // The front window is the highest one that is open and not minimised.
  const activeId = [...zOrder].reverse().find((id) => openWindows.includes(id) && !minimized.includes(id)) || null;

  // Taskbar click: open, restore, bring to front, or minimise if already in front.
  const selectFromTaskbar = (id) => {
    if (activeId === id) minimizeWindow(id);
    else openWindow(id);
  };
  const desktopBg = isDark ? "#0E0F0E" : "#E5E0D5";
  const dotColor = isDark ? "rgba(236, 233, 223, 0.08)" : "rgba(27, 26, 23, 0.11)";
  const barBg = isDark ? "rgba(20, 21, 19, 0.92)" : "rgba(245, 242, 235, 0.92)";
  const ink = isDark ? "#ECE9DF" : "#1B1A17";
  const border = isDark ? "#3A3933" : "#1B1A17";
  const accent = isDark ? "#2DD4BF" : "#0F766E";

  const windowConfigs = [
    {
      id: "welcome",
      title: "Dhruv_Shah.sys",
      subtitle: "System 7.5",
      width: "560px",
      initialPos: { x: 110, y: 58 },
      render: () => <WelcomeApp isDark={isDark} onOpenWindow={openWindow} />,
    },
    {
      id: "projects",
      title: "Finder — Selected_Work",
      subtitle: "5 items",
      width: "740px",
      initialPos: { x: 520, y: 88 },
      render: () => (
        <FinderProjectsApp
          isDark={isDark}
          onPreviewProject={(p) => setPreviewProject(p)}
        />
      ),
    },
    {
      id: "about",
      title: "README.txt",
      subtitle: "Bio",
      width: "500px",
      initialPos: { x: 180, y: 120 },
      render: () => <AboutApp isDark={isDark} />,
    },
    {
      id: "stack",
      title: "Capabilities.sys",
      subtitle: "Tech",
      width: "540px",
      initialPos: { x: 320, y: 140 },
      render: () => <StackApp isDark={isDark} />,
    },
    {
      id: "journal",
      title: "Journal.app",
      subtitle: "Field Notes",
      width: "600px",
      initialPos: { x: 260, y: 95 },
      render: () => blogSection,
    },
    {
      id: "mail",
      title: "Mail.app",
      subtitle: "Compose",
      width: "520px",
      initialPos: { x: 380, y: 105 },
      render: () => <MailApp isDark={isDark} />,
    },
    {
      id: "arcade",
      title: "Tile Arcade",
      subtitle: "Play",
      width: "560px",
      initialPos: { x: 260, y: 48 },
      render: () => <TileArcade paused={saverActive || activeId !== "arcade"} />,
    },
    {
      id: "settings",
      title: "Settings",
      subtitle: "Preferences",
      width: "560px",
      initialPos: { x: 220, y: 70 },
      render: () => (
        <OsSettingsApp
          settings={settings}
          onChangeSettings={setSettings}
          onPreviewScreensaver={startSaver}
          onReset={() => setSettings(DEFAULT_SETTINGS)}
        />
      ),
    },
  ];

  return (
    <div
      onClickCapture={(event) => {
        const target = event.target instanceof Element ? event.target.closest("button, a[href], [role='button']") : null;
        if (settings.sound && target && !target.matches(":disabled, [aria-disabled='true']")) playInterfaceClick();
      }}
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: desktopBg,
        backgroundImage: `radial-gradient(${dotColor} 1px, transparent 1px)`,
        backgroundSize: "18px 18px",
        color: ink,
        position: "relative",
        overflowX: "hidden",
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
    >
      <ScreenEffects
        idleEnabled={settings.screensavers.length > 0}
        saverActive={saverActive}
        saverTypes={settings.screensavers}
        delaySeconds={settings.saverDelay}
        sound={settings.sound}
        onStart={startSaver}
        onDismiss={dismissSaver}
      />
      <style>{`
        @media (max-width: 919px) {
          .finder-layout { grid-template-columns: 1fr !important; }
          .finder-sidebar { border-right: none !important; border-bottom: 1px solid rgba(128,128,128,0.2) !important; flex-direction: row !important; overflow-x: auto; }
          .os-desktop-icons { display: none !important; }
          .os-menu-links { display: none !important; }
        }
      `}</style>

      {/* Live Pixel-Art Developer -> Pipeline -> Globe Wallpaper */}
      {settings.wallpaper === "live" ? (
        <PixelWorldWallpaper onOpenWindow={openWindow} />
      ) : (
        <div aria-hidden="true" style={{ position: "fixed", inset: 0, background: (WALLPAPERS.find((w) => w.id === settings.wallpaper) || WALLPAPERS[1]).css }} />
      )}

      {/* Top System Menu Bar */}
      <header
        className="os-system-bar"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "34px",
          zIndex: 2000,
          background: barBg,
          backdropFilter: "blur(12px)",
          borderBottom: `1.5px solid ${border}`,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "11px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <button
            type="button"
            onClick={() => openWindow("welcome")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              fontWeight: 700,
              color: ink,
              cursor: "pointer",
            }}
          >
            <span
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "2px",
                background: accent,
                display: "inline-block",
              }}
            />
            Dhruv&apos;s OS
            <span className="os-version" style={{ opacity: 0.45, fontWeight: 400, fontSize: "10px" }}>v2.6</span>
          </button>

          <nav className="os-menu-links" style={{ display: "flex", gap: "14px" }}>
            {[
              { id: "projects", label: "Work" },
              { id: "about", label: "About" },
              { id: "stack", label: "Stack" },
              { id: "journal", label: "Journal" },
              { id: "mail", label: "Mail" },
              { id: "settings", label: "Settings" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openWindow(item.id)}
                style={{
                  color: openWindows.includes(item.id) ? ink : "rgba(128,128,128,0.85)",
                  fontWeight: activeId === item.id ? 700 : 500,
                  cursor: "pointer",
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            type="button"
            onClick={() => setSettings((prev) => ({ ...prev, theme: prev.theme === "dark" ? "light" : "dark" }))}
            aria-label="Toggle OS theme"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              padding: "3px 8px",
              borderRadius: "4px",
              border: `1px solid ${border}`,
              color: ink,
              fontSize: "10px",
              cursor: "pointer",
            }}
          >
            {isDark ? <Sun size={11} /> : <Moon size={11} />}
            {isDark ? "Paper" : "CRT"}
          </button>
          <a href="/admin" style={{ color: ink, fontWeight: 600, textDecoration: "none" }}>Log in</a>
          <span style={{ opacity: 0.7 }}>{clock || "09:00"}</span>
        </div>
      </header>

      {/* Desktop Canvas */}
      <main
        ref={constraintsRef}
        style={{
          position: "relative",
          minHeight: "100vh",
          padding: isMobile ? "52px 14px 96px" : "46px 24px 96px",
          display: isMobile ? "flex" : "block",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        {/* Desktop Icons Column (Desktop Only) */}
        <aside
          className="os-desktop-icons portfolio-shortcuts"
          style={{
            position: "absolute",
            top: "56px",
            left: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            zIndex: 2,
          }}
        >
          {desktopIcons.map(({ id, label, icon: Icon }) => {
            const isOpen = openWindows.includes(id);
            return (
              <motion.button
                key={id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => openWindow(id)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "6px",
                  width: "74px",
                  cursor: "pointer",
                  color: ink,
                }}
              >
                <div
                  style={{
                    width: "46px",
                    height: "46px",
                    borderRadius: "8px",
                    background: isDark ? "#1C1D1A" : "#F5F2EB",
                    border: `1.5px solid ${border}`,
                    boxShadow: isOpen ? `2px 2px 0px ${accent}` : `2px 2px 0px ${border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: isOpen ? accent : ink,
                  }}
                >
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    padding: "2px 6px",
                    borderRadius: "3px",
                    background: isOpen ? accent : barBg,
                    color: isOpen ? "#FFF" : ink,
                  }}
                >
                  {label}
                </span>
              </motion.button>
            );
          })}


        </aside>

        {/* Windows */}
        <AnimatePresence initial={false}>
          {windowConfigs.map((cfg) => {
            const shouldShow = openWindows.includes(cfg.id);
            if (!shouldShow) return null;
            const zIndex = 10 + zOrder.indexOf(cfg.id);
            return (
              <OsWindow
                key={cfg.id}
                id={cfg.id}
                title={cfg.title}
                subtitle={cfg.subtitle}
                width={cfg.width}
                initialPos={cfg.initialPos}
                zIndex={zIndex}
                isMinimized={minimized.includes(cfg.id)}
                isMaximized={maximized.includes(cfg.id)}
                onToggleMaximize={() => toggleMaximize(cfg.id)}
                isActive={activeId === cfg.id}
                isDark={isDark}
                isMobile={isMobile}
                dragConstraintsRef={constraintsRef}
                onFocus={() => focusWindow(cfg.id)}
                onClose={() => closeWindow(cfg.id)}
                onMinimize={() => minimizeWindow(cfg.id)}
              >
                {cfg.render()}
              </OsWindow>
            );
          })}
        </AnimatePresence>

      </main>

      <OsTaskbar
        apps={taskbarApps}
        openIds={openWindows}
        activeId={activeId}
        onSelect={selectFromTaskbar}
      />
      <PrivacyNotice />

      {/* Live Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            className="os-preview-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 4000,
              background: "rgba(15, 15, 13, 0.85)",
              backdropFilter: "blur(8px)",
              padding: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              className="os-preview-window"
              style={{
                width: "100%",
                maxWidth: "1100px",
                height: "85vh",
                background: "#F5F2EB",
                border: "2px solid #1B1A17",
                borderRadius: "8px",
                boxShadow: "6px 6px 0px #1B1A17",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "40px",
                  padding: "0 14px",
                  background: "#EBE6DA",
                  borderBottom: "1.5px solid #1B1A17",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  color: "#1B1A17",
                }}
              >
                <span>Preview — {previewProject.title.replace(/\n/g, " ")}</span>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <a
                    href={previewProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "4px", color: "#0F766E", textDecoration: "none", fontWeight: 600 }}
                  >
                    Open Tab <ArrowUpRight size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    style={{ cursor: "pointer", display: "flex", color: "#1B1A17" }}
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
              <iframe
                src={previewProject.demoUrl}
                title={previewProject.title}
                style={{ width: "100%", flex: 1, border: "none", background: "#FFF" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
