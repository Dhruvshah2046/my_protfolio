"use client";

import { BookOpen, Cpu, FileText, Folder, Gamepad2, Mail, Settings, Terminal, LayoutGrid } from "lucide-react";

const ICONS = {
  about: FileText, projects: Folder, terminal: Terminal, blog: BookOpen,
  contact: Mail, game: Gamepad2, stack: Cpu, settings: Settings,
};

export function AppIconBadge({ iconKey, size = 34, active = false }) {
  const Icon = ICONS[iconKey] || LayoutGrid;
  return (
    <span className={`os-app-icon ${active ? "is-active" : ""}`} style={{ width: size, height: size }} aria-hidden="true">
      <Icon size={Math.round(size * 0.55)} strokeWidth={1.8} />
    </span>
  );
}
