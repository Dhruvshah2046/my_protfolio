'use client';
import PixelIcon from './PixelIcon';

import React from 'react';

const ICON_PATHS = {
  about: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19.5a7 7 0 0 1 14 0" />
    </>
  ),
  projects: (
    <>
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-10Z" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="m7.5 9.5 3 2.5-3 2.5M12.5 14.5H16.5" />
    </>
  ),
  blog: (
    <>
      <path d="M6 4h9l3 3v13H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="M9 9h6M9 13h6M9 17h4" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  game: (
    <>
      <rect x="2.5" y="7" width="19" height="11" rx="4" />
      <path d="M8 12.5h3M9.5 11v3M15.5 11.5h.01M17.5 13.5h.01" />
    </>
  ),
  default: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
};

function LineIconBadge({
  iconKey = 'default',
  accent = '#38bdf8',
  size = 36,
  active = false,
  running = false,
}) {
  const path = ICON_PATHS[iconKey] || ICON_PATHS.default;

  return (
    <span
      className={`os-app-icon ${active ? 'is-active' : ''} ${running ? 'is-running' : ''}`}
      style={{
        width: size,
        height: size,
        '--app-accent': accent,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {path}
      </svg>
    </span>
  );
}

const PIXEL_IDS = { about: 'about', projects: 'projects', terminal: 'welcome', blog: 'journal', contact: 'mail', game: 'arcade', stack: 'stack', settings: 'settings' };

export function AppIconBadge(props) {
  const { iconKey, size = 36, active = false, running = false, accent = '#38bdf8' } = props;
  const id = PIXEL_IDS[iconKey];
  if (!id) return <LineIconBadge {...props} />;
  return (
    <span className={`os-app-icon ${active ? 'is-active' : ''} ${running ? 'is-running' : ''}`} style={{ width: size, height: size, '--app-accent': accent }} aria-hidden="true">
      <PixelIcon id={id} />
    </span>
  );
}
