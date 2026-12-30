"use client";

import { AppIconBadge } from "./OsTaskbarIcons";

export default function OsTaskbar({ apps, openIds, activeId, onSelect }) {
  // Pinned apps always show; the others appear only while they are open.
  const visible = apps.filter((app) => app.pinned || openIds.includes(app.id));

  return (
    <div className="os-taskbar-wrap">
      <nav className="os-taskbar" aria-label="Taskbar">
        {visible.map((app) => {
          const isOpen = openIds.includes(app.id);
          const isActive = activeId === app.id;
          const state = isActive ? "active" : isOpen ? "sleeping" : "closed";
          return (
            <button
              key={app.id}
              type="button"
              className={`os-task-btn ${isOpen ? "is-open" : ""} ${isActive ? "is-focused" : ""}`}
              title={app.title}
              aria-label={`${app.title}, ${state}`}
              onClick={() => onSelect(app.id)}
            >
              <AppIconBadge iconKey={app.iconKey} accent={app.accent} size={34} active={isActive} running={isOpen} />
              {isOpen && <span className="os-task-btn__dot" />}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
