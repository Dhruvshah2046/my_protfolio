"use client";

import Link from "next/link";

export const DEFAULT_SETTINGS = {
  theme: "light",
  wallpaper: "live",
  screensavers: ["baseball"],
  saverDelay: 90,
  sound: true,
};

export const WALLPAPERS = [
  { id: "live", label: "Live pixel room", css: "linear-gradient(135deg, #0f766e, #1e293b)" },
  { id: "night", label: "Night", css: "linear-gradient(180deg, #0f172a, #020617)" },
  { id: "forest", label: "Forest", css: "linear-gradient(180deg, #1b3b2b, #0c1913)" },
  { id: "lavender", label: "Lavender", css: "linear-gradient(180deg, #3b2f54, #171324)" },
  { id: "sunset", label: "Sunset", css: "linear-gradient(135deg, #7c2d12, #1e1b4b)" },
  { id: "clouds", label: "Clouds", css: "linear-gradient(180deg, #fdba74, #38bdf8)" },
];

const SAVERS = [
  { id: "baseball", label: "Baseball" },
  { id: "stars", label: "Starfield" },
  { id: "code", label: "Code rain" },
  { id: "logo", label: "Bouncing logo" },
  { id: "waves", label: "Neon waves" },
  { id: "fireworks", label: "Fireworks" },
];

const heading = { fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.75, margin: "0 0 8px" };
const row = { display: "flex", flexWrap: "wrap", gap: "8px" };

function Choice({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        padding: "9px 12px", borderRadius: "8px", cursor: "pointer", color: "#f8fafc",
        border: active ? "2px solid #4ee1d6" : "2px solid rgba(148,163,184,0.25)",
        background: active ? "rgba(78,225,214,0.14)" : "rgba(15,23,42,0.7)",
      }}
    >
      {children}
    </button>
  );
}

export default function OsSettingsApp({ settings, onChangeSettings, onPreviewScreensaver, onReset }) {
  const update = (patch) => onChangeSettings((prev) => ({ ...prev, ...patch }));

  return (
    <div style={{ padding: "18px", background: "#0b1220", color: "#e2e8f0", fontSize: "13px", display: "flex", flexDirection: "column", gap: "20px" }}>
      <section>
        <h3 style={heading}>Theme</h3>
        <div style={row}>
          <Choice active={settings.theme === "light"} onClick={() => update({ theme: "light" })}>Light</Choice>
          <Choice active={settings.theme === "dark"} onClick={() => update({ theme: "dark" })}>Dark</Choice>
        </div>
      </section>

      <section>
        <h3 style={heading}>Wallpaper</h3>
        <div style={row}>
          {WALLPAPERS.map((item) => (
            <Choice key={item.id} active={settings.wallpaper === item.id} onClick={() => update({ wallpaper: item.id })}>
              <span style={{ display: "block", width: "96px", height: "34px", borderRadius: "5px", background: item.css, marginBottom: "6px" }} />
              {item.label}
            </Choice>
          ))}
        </div>
      </section>

      <section>
        <h3 style={heading}>Screensavers (pick one or more)</h3>
        <div style={row}>
          {SAVERS.map((item) => {
            const on = settings.screensavers.includes(item.id);
            return (
              <Choice key={item.id} active={on} onClick={() => update({ screensavers: on ? settings.screensavers.filter((id) => id !== item.id) : [...settings.screensavers, item.id] })}>
                {on ? "\u2713 " : ""}{item.label}
              </Choice>
            );
          })}
        </div>
        <p style={{ opacity: 0.65, margin: "8px 0 0" }}>
          {settings.screensavers.length === 0 ? "Screensaver is off." : settings.screensavers.length > 1 ? "Selected ones change every 20 seconds." : ""}
        </p>
        {settings.screensavers.length > 0 && (
          <div style={{ ...row, alignItems: "center", marginTop: "10px" }}>
            <label>
              Start after{" "}
              <select
                value={settings.saverDelay}
                onChange={(e) => update({ saverDelay: Number(e.target.value) })}
                style={{ padding: "6px", borderRadius: "6px", background: "#0f172a", color: "#f8fafc", border: "1px solid #475569" }}
              >
                <option value={60}>1 minute</option>
                <option value={90}>90 seconds</option>
                <option value={180}>3 minutes</option>
                <option value={300}>5 minutes</option>
              </select>
            </label>
            <Choice active={false} onClick={onPreviewScreensaver}>Preview</Choice>
          </div>
        )}
      </section>

      <section>
        <h3 style={heading}>Sound</h3>
        <div style={row}>
          <Choice active={settings.sound} onClick={() => update({ sound: true })}>On</Choice>
          <Choice active={!settings.sound} onClick={() => update({ sound: false })}>Off</Choice>
        </div>
      </section>

      <div style={{ ...row, justifyContent: "space-between", alignItems: "center" }}>
        <Choice active={false} onClick={onReset}>Reset to default</Choice>
        <Link href="/privacy" style={{ color: "#4ee1d6" }}>Privacy</Link>
      </div>
    </div>
  );
}
