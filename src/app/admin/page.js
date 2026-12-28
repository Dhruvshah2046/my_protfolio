"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "8px",
  color: "white",
  fontFamily: "'Space Grotesk', sans-serif",
  fontSize: "14px",
  outline: "none",
};

const labelStyle = {
  display: "block",
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: "10px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "rgba(255,255,255,0.5)",
  marginBottom: "8px",
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [autoFilling, setAutoFilling] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    demoUrl: "",
    title: "",
    img: "",
    type: "h",
    tech: "",
    overview: "",
  });

  const loadProjects = useCallback(async () => {
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem("portfolio_admin_pw");
    if (saved) {
      setPassword(saved);
      setAuthenticated(true);
    }
    loadProjects();
  }, [loadProjects]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password.trim()) return;
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/projects/preview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password.trim(),
        },
        body: JSON.stringify({ url: "invalid" }),
      });
      if (res.status === 401) {
        setStatus({ type: "error", text: "Incorrect admin password." });
      } else if (res.status === 500) {
        const data = await res.json().catch(() => ({}));
        setStatus({ type: "error", text: data.error || "Server configuration error." });
      } else {
        sessionStorage.setItem("portfolio_admin_pw", password.trim());
        setAuthenticated(true);
        setStatus(null);
      }
    } catch {
      setStatus({ type: "error", text: "Network error while verifying password." });
    } finally {
      setLoading(false);
    }
  };

  const handleAutoFill = async () => {
    if (!form.demoUrl.trim()) {
      setStatus({ type: "error", text: "Paste a website URL first." });
      return;
    }
    setAutoFilling(true);
    setStatus(null);
    try {
      const res = await fetch("/api/projects/preview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify({ url: form.demoUrl.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Could not auto-fill from URL." });
      } else {
        setForm((prev) => ({
          ...prev,
          title: prev.title || data.title || "",
          overview: prev.overview || data.overview || "",
          img: prev.img || data.img || "",
        }));
        setStatus({ type: "success", text: "Auto-filled details from website!" });
      }
    } catch {
      setStatus({ type: "error", text: "Failed to fetch site preview." });
    } finally {
      setAutoFilling(false);
    }
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const techList = form.tech
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const isEditing = Boolean(editingId);
      const res = await fetch("/api/projects", {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify({
          ...(isEditing ? { id: editingId } : {}),
          title: form.title,
          demoUrl: form.demoUrl,
          img: form.img,
          type: form.type,
          tech: techList,
          overview: form.overview,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || `Failed to ${isEditing ? "update" : "publish"} project.` });
      } else {
        setStatus({
          type: "success",
          text: isEditing
            ? "Project updated! Changes are live on your portfolio."
            : "Project published! It is now live on your portfolio.",
        });
        setEditingId(null);
        setForm({ demoUrl: "", title: "", img: "", type: "h", tech: "", overview: "" });
        loadProjects();
      }
    } catch {
      setStatus({ type: "error", text: "Network error while saving project." });
    } finally {
      setLoading(false);
    }
  };

  const handleStartEdit = (project) => {
    setEditingId(project.id);
    setForm({
      demoUrl: project.demo_url || "",
      title: project.title || "",
      img: project.img || "",
      type: project.type === "v" ? "v" : "h",
      tech: Array.isArray(project.tech) ? project.tech.join(", ") : "",
      overview: project.overview || "",
    });
    setStatus(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({ demoUrl: "", title: "", img: "", type: "h", tech: "", overview: "" });
    setStatus(null);
  };

  const handleDelete = async (id) => {
    if (!id) return;
    setStatus(null);
    try {
      const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { "x-admin-password": password },
      });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
        setStatus({ type: "success", text: "Project removed." });
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus({ type: "error", text: data.error || "Failed to delete project." });
      }
    } catch {
      setStatus({ type: "error", text: "Network error while deleting." });
    }
  };

  return (
    <main className="admin-page" style={{ minHeight: "100vh", background: "#0a0a0a", color: "white", padding: "48px 24px", cursor: "auto" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#7000FF", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "8px" }}>
              Portfolio CMS
            </div>
            <h1 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-0.03em" }}>Add Website</h1>
          </div>
          <Link href="/" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "rgba(255,255,255,0.6)", textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)", padding: "8px 16px", borderRadius: "100px" }}>
            ← Back to Site
          </Link>
        </div>

        {status && (
          <div style={{
            padding: "12px 16px",
            borderRadius: "8px",
            marginBottom: "24px",
            fontSize: "14px",
            background: status.type === "error" ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)",
            border: `1px solid ${status.type === "error" ? "rgba(239,68,68,0.4)" : "rgba(34,197,94,0.4)"}`,
            color: status.type === "error" ? "#fca5a5" : "#86efac",
          }}>
            {status.text}
          </div>
        )}

        {!authenticated ? (
          <form onSubmit={handleLogin} style={{ background: "#111116", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "28px" }}>
            <label style={labelStyle}>Admin Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter ADMIN_PASSWORD"
              style={{ ...inputStyle, marginBottom: "16px" }}
              required
            />
            <button
              type="submit"
              disabled={loading}
              style={{ padding: "12px 24px", background: "#7000FF", color: "white", borderRadius: "100px", fontWeight: 700, cursor: "pointer", fontSize: "14px" }}
            >
              {loading ? "Checking..." : "Unlock Admin"}
            </button>
          </form>
        ) : (
          <>
            <form onSubmit={handlePublish} style={{ background: "#111116", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <label style={labelStyle}>Website URL *</label>
                <div style={{ display: "flex", gap: "10px" }}>
                  <input
                    type="url"
                    value={form.demoUrl}
                    onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
                    placeholder="https://my-new-site.vercel.app"
                    style={inputStyle}
                    required
                  />
                  <button
                    type="button"
                    onClick={handleAutoFill}
                    disabled={autoFilling}
                    style={{
                      padding: "0 18px",
                      background: "rgba(112,0,255,0.18)",
                      border: "1px solid rgba(112,0,255,0.5)",
                      color: "white",
                      borderRadius: "8px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px",
                      whiteSpace: "nowrap",
                      cursor: "pointer",
                    }}
                  >
                    {autoFilling ? "Fetching..." : "Auto-Fill"}
                  </button>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Project Title *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Nova AI Dashboard"
                  style={inputStyle}
                  required
                />
              </div>

              <div className="admin-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 160px", gap: "16px" }}>
                <div>
                  <label style={labelStyle}>Cover Image URL (optional)</label>
                  <input
                    type="text"
                    value={form.img}
                    onChange={(e) => setForm({ ...form, img: e.target.value })}
                    placeholder="https://... or /images/sync-cover.png"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Card Aspect</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="h" style={{ background: "#111" }}>Horizontal (16:10)</option>
                    <option value="v" style={{ background: "#111" }}>Vertical (3:4)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Tech Stack (comma separated)</label>
                <input
                  type="text"
                  value={form.tech}
                  onChange={(e) => setForm({ ...form, tech: e.target.value })}
                  placeholder="Next.js, Tailwind CSS, Supabase"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Description / Overview</label>
                <textarea
                  rows={4}
                  value={form.overview}
                  onChange={(e) => setForm({ ...form, overview: e.target.value })}
                  placeholder="Brief description of what you built..."
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </div>

              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <button
                  type="submit"
                  disabled={loading}
                  style={{ padding: "14px 28px", background: "#7000FF", color: "white", borderRadius: "100px", fontWeight: 700, cursor: "pointer", fontSize: "14px" }}
                >
                  {loading ? (editingId ? "Updating..." : "Publishing...") : (editingId ? "Update Project" : "Publish to Portfolio")}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    style={{ padding: "14px 22px", background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.8)", borderRadius: "100px", fontWeight: 600, cursor: "pointer", fontSize: "14px" }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            <div style={{ marginTop: "40px" }}>
              <div style={{ ...labelStyle, marginBottom: "16px" }}>
                Dynamic Projects ({projects.length})
              </div>
              {projects.length === 0 ? (
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px" }}>
                  No dynamic projects added yet.
                </p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {projects.map((p) => (
                    <div
                      key={p.id || p.title}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "16px 20px",
                        background: "#111116",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "10px",
                        gap: "16px",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: "15px" }}>{p.title}</div>
                        <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {p.demo_url}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                        <button
                          type="button"
                          onClick={() => handleStartEdit(p)}
                          style={{
                            padding: "8px 14px",
                            background: "rgba(112,0,255,0.16)",
                            border: "1px solid rgba(112,0,255,0.45)",
                            color: "#d8b4fe",
                            borderRadius: "8px",
                            fontSize: "12px",
                            cursor: "pointer",
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id)}
                          style={{
                            padding: "8px 14px",
                            background: "rgba(239,68,68,0.12)",
                            border: "1px solid rgba(239,68,68,0.35)",
                            color: "#fca5a5",
                            borderRadius: "8px",
                            fontSize: "12px",
                            cursor: "pointer",
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
