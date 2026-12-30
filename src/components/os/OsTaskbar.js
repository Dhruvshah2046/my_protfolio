'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AppIconBadge } from './OsTaskbarIcons';

export default function OsTaskbar({
  apps = [],
  windows = [],
  activeWindowId = null,
  soundEnabled = true,
  onToggleSound,
  onLaunchApp,
  onSelectWindow,
  onShowDesktop,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const windowByAppId = useMemo(() => {
    const map = new Map();
    for (const win of windows) {
      map.set(win.appId ?? win.id, win);
    }
    return map;
  }, [windows]);

  const timeLabel = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="os-taskbar-wrap" role="region" aria-label="Desktop Taskbar">
      {menuOpen && (
        <div className="os-start-menu" role="menu">
          <div className="os-start-menu__header">Applications</div>
          <div className="os-start-menu__grid">
            {apps.map((app) => (
              <button
                key={app.id}
                type="button"
                className="os-start-item"
                onClick={() => {
                  setMenuOpen(false);
                  onLaunchApp?.(app.id);
                }}
              >
                <AppIconBadge
                  iconKey={app.iconKey}
                  accent={app.accent}
                  size={30}
                  running={windowByAppId.has(app.id)}
                />
                <span>{app.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <nav className="os-taskbar" aria-label="Taskbar">
        <button
          type="button"
          className={`os-start-btn ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Open applications menu"
        >
          <AppIconBadge iconKey="default" accent="#22d3ee" size={22} active={menuOpen} />
          <span className="os-start-btn__label">Start</span>
        </button>

        <div className="os-taskbar__items">
          {apps.map((app) => {
            const win = windowByAppId.get(app.id);
            const isOpen = Boolean(win);
            const isMinimized = Boolean(win?.isMinimized);
            const isFocused = isOpen && !isMinimized && win.id === activeWindowId;

            return (
              <button
                key={app.id}
                type="button"
                className={[
                  'os-task-btn',
                  isFocused ? 'is-focused' : '',
                  isOpen ? 'is-open' : '',
                  isMinimized ? 'is-minimized' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                title={app.title}
                onClick={() => {
                  setMenuOpen(false);
                  if (isOpen) {
                    onSelectWindow?.(win.id);
                  } else {
                    onLaunchApp?.(app.id);
                  }
                }}
              >
                <AppIconBadge
                  iconKey={app.iconKey}
                  accent={app.accent}
                  size={24}
                  active={isFocused}
                  running={isOpen}
                />
                <span className="os-task-btn__label">{app.title}</span>
                {isOpen && <span className="os-task-btn__dot" />}
              </button>
            );
          })}
        </div>

        <div className="os-tray">
          {onToggleSound && (
            <button
              type="button"
              className="os-tray-btn"
              onClick={onToggleSound}
              title={soundEnabled ? 'Mute interface sound' : 'Enable interface sound'}
              aria-pressed={soundEnabled}
            >
              {soundEnabled ? 'SFX On' : 'Muted'}
            </button>
          )}
          <button
            type="button"
            className="os-tray-btn os-tray-clock"
            onClick={onShowDesktop}
            title="Show Desktop"
          >
            {timeLabel}
          </button>
        </div>
      </nav>
    </div>
  );
}
