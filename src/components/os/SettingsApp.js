"use client";

import { useState } from "react";
import { Check, RotateCcw, Monitor, Sparkles, Lock } from "lucide-react";

const BG_PRESETS = [
  { id: "live", label: "LIVE PIXEL", preview: "linear-gradient(135deg, #0f766e, #1e293b)" },
  { id: "warm", label: "WARM NEUTRAL", preview: "linear-gradient(180deg, #2b2623, #171513)" },
  { id: "cool", label: "COOL GRAY", preview: "linear-gradient(180deg, #273244, #0f172a)" },
  { id: "lavender", label: "LAVENDER", preview: "linear-gradient(180deg, #3b2f54, #171324)" },
  { id: "forest", label: "FOREST", preview: "linear-gradient(180deg, #1b3b2b, #0c1913)" },
  { id: "sunset", label: "SUNSET", preview: "linear-gradient(135deg, #7c2d12, #1e1b4b)" },
  { id: "clouds", label: "CLOUDS", preview: "linear-gradient(180deg, #fdba74, #38bdf8)" },
  { id: "street", label: "STREET", preview: "linear-gradient(135deg, #475569, #1e293b)" },
  { id: "beach", label: "BEACH", preview: "linear-gradient(135deg, #22d3ee, #0369a1)" },
  { id: "meadow", label: "MEADOW", preview: "linear-gradient(180deg, #7dd3fc, #4ade80)" },
  { id: "night", label: "NIGHT", preview: "linear-gradient(180deg, #0f172a, #020617)" },
];

export default function OsSettingsApp({
  settings,
  onChangeSettings,
  onResetLayout,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMsg, setAuthMsg] = useState("");

  const update = (patch) => onChangeSettings((prev) => ({ ...prev, ...patch }));

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setAuthMsg("Enter email and password.");
      return;
    }
    setAuthMsg("Saved locally. Connect /api/auth or Supabase to verify admin session.");
  };

  return (
    <div
      style={{
        padding: "18px",
        background: "#0b1220",
        color: "#e2e8f0",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "11px",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
        maxHeight: "72vh",
        overflowY: "auto",
      }}
    >
      {/* APPEARANCE */}
      <section>
        <div style={{ letterSpacing: "0.1em", opacity: 0.75, marginBottom: "8px" }}>
          APPEARANCE
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {["light", "dark"].map((mode) => {
            const active = settings.theme === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => update({ theme: mode })}
                style={{
                  padding: "12px 14px",
                  borderRadius: "8px",
                  border: active ? "1.5px solid #cbd5e1" : "1px solid rgba(148,163,184,0.28)",
                  background: active ? "rgba(148,163,184,0.14)" : "rgba(15,23,42,0.65)",
                  color: "#f8fafc",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  textTransform: "uppercase",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  <Monitor size={14} />
                  {mode}
                </span>
                {active && <Check size={14} />}
              </button>
            );
          })}
        </div>
      </section>

      {/* BACKGROUND */}
      <section>
        <div style={{ letterSpacing: "0.1em", opacity: 0.75, marginBottom: "8px" }}>
          BACKGROUND
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(135px, 1fr))",
            gap: "10px",
          }}
        >
          {BG_PRESETS.map((preset) => {
            const active = settings.background === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => update({ background: preset.id })}
                style={{
                  padding: "8px",
                  borderRadius: "8px",
                  border: active ? "1.5px solid #f8fafc" : "1px solid rgba(148,163,184,0.25)",
                  background: "rgba(15,23,42,0.75)",
                  color: "#f8fafc",
                  cursor: "pointer",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    height: "34px",
                    borderRadius: "5px",
                    background: preset.preview,
                    marginBottom: "6px",
                    border: "1px solid rgba(255,255,255,0.14)",
                  }}
                />
                <span style={{ fontSize: "10px" }}>{preset.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* CRT EFFECT */}
      <section>
        <div style={{ letterSpacing: "0.1em", opacity: 0.75, marginBottom: "8px" }}>
          CRT EFFECT
        </div>
        <div
          style={{
            padding: "12px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(148,163,184,0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontWeight: 700 }}>ENABLE CRT EFFECT</div>
            <div style={{ fontSize: "10px", opacity: 0.65 }}>RETRO MONITOR LOOK</div>
          </div>
          <input
            type="checkbox"
            checked={settings.crtEffect}
            onChange={(e) => update({ crtEffect: e.target.checked })}
            aria-label="Enable CRT effect"
          />
        </div>
      </section>

      {/* PORTFOLIO */}
      <section>
        <div style={{ letterSpacing: "0.1em", opacity: 0.75, marginBottom: "8px" }}>
          PORTFOLIO
        </div>
        <div
          style={{
            padding: "12px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(148,163,184,0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <Sparkles size={13} /> RETRO IMAGE FILTER
            </div>
            <div style={{ fontSize: "10px", opacity: 0.65 }}>
              APPLY VINTAGE LOOK TO PROJECT IMAGES
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.retroFilter}
            onChange={(e) => update({ retroFilter: e.target.checked })}
            aria-label="Retro image filter"
          />
        </div>
      </section>

      {/* DESKTOP LAYOUT */}
      <section>
        <div style={{ letterSpacing: "0.1em", opacity: 0.75, marginBottom: "8px" }}>
          DESKTOP LAYOUT
        </div>
        <div
          style={{
            padding: "12px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(148,163,184,0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontWeight: 700 }}>RESET ICON POSITIONS</div>
            <div style={{ fontSize: "10px", opacity: 0.65 }}>RESTORE DEFAULT GRID LAYOUT</div>
          </div>
          <button
            type="button"
            onClick={onResetLayout}
            style={{
              padding: "6px 10px",
              borderRadius: "6px",
              border: "1px solid rgba(148,163,184,0.4)",
              background: "transparent",
              color: "#f8fafc",
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer",
            }}
          >
            <RotateCcw size={12} /> RESET
          </button>
        </div>
      </section>

      {/* ADMIN ACCESS */}
      <section>
        <div style={{ letterSpacing: "0.1em", opacity: 0.75, marginBottom: "8px" }}>
          ADMIN ACCESS
        </div>
        <form
          onSubmit={handleAdminSubmit}
          style={{
            padding: "14px",
            borderRadius: "8px",
            border: "1px solid rgba(148,163,184,0.28)",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <div style={{ fontSize: "10px", opacity: 0.7, display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <Lock size={12} /> SIGN IN TO ACCESS ADMIN FEATURES LIKE EMPTYING TRASH
          </div>
          <input
            type="email"
            placeholder="EMAIL"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "9px 10px",
              borderRadius: "6px",
              border: "1px solid rgba(148,163,184,0.3)",
              background: "#0f172a",
              color: "#f8fafc",
              fontFamily: "inherit",
            }}
          />
          <input
            type="password"
            placeholder="PASSWORD"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "9px 10px",
              borderRadius: "6px",
              border: "1px solid rgba(148,163,184,0.3)",
              background: "#0f172a",
              color: "#f8fafc",
              fontFamily: "inherit",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "none",
              background: "#f8fafc",
              color: "#0f172a",
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            SIGN IN
          </button>
          {authMsg && <div style={{ fontSize: "10px", color: "#2dd4bf" }}>{authMsg}</div>}
        </form>
      </section>
    </div>
  );
}
