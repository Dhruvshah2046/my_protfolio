import crypto from "crypto";

function verifyAdminPassword(req) {
  const configured = process.env.ADMIN_PASSWORD;
  const provided = req.headers.get("x-admin-password") || "";
  if (!configured || !provided) return false;

  const a = Buffer.from(configured, "utf8");
  const b = Buffer.from(provided, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function getSupabaseConfig(preferServiceRole = false) {
  const url = process.env.SUPABASE_URL;
  const key = preferServiceRole
    ? process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY
    : process.env.SUPABASE_ANON_KEY;
  return { url, key };
}

function isSafeUrl(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (trimmed.startsWith("/")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    const { url, key } = getSupabaseConfig(false);
    if (!url || !key) {
      return new Response(JSON.stringify({ projects: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const response = await fetch(`${url}/rest/v1/projects?select=*&order=created_at.asc`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return new Response(JSON.stringify({ projects: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const rows = await response.json();
    return new Response(JSON.stringify({ projects: Array.isArray(rows) ? rows : [] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ projects: [] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
}

function parseProjectBody(body) {
  const title = typeof body.title === "string" ? body.title.trim().slice(0, 120) : "";
  const demoUrl = typeof body.demoUrl === "string" ? body.demoUrl.trim().slice(0, 500) : "";
  const img = typeof body.img === "string" && body.img.trim() ? body.img.trim().slice(0, 500) : "/images/sync-cover.png";
  const type = body.type === "v" ? "v" : "h";
  const overview = typeof body.overview === "string" ? body.overview.trim().slice(0, 2000) : "";
  const tech = Array.isArray(body.tech)
    ? body.tech.map((t) => String(t).trim()).filter(Boolean).slice(0, 12)
    : [];

  if (!title || !demoUrl || !isSafeUrl(demoUrl) || !isSafeUrl(img)) {
    return { error: "Please provide a valid title and http(s) URL." };
  }

  return {
    record: {
      title,
      demo_url: demoUrl,
      img,
      type,
      overview: overview || `Live web project: ${title}`,
      tech,
    },
  };
}

export async function POST(req) {
  try {
    if (!process.env.ADMIN_PASSWORD) {
      return new Response(JSON.stringify({ error: "ADMIN_PASSWORD is not configured on the server." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!verifyAdminPassword(req)) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { url, key } = getSupabaseConfig(true);
    if (!url || !key) {
      return new Response(JSON.stringify({ error: "Supabase is not configured." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const { record, error } = parseProjectBody(body);
    if (error) {
      return new Response(JSON.stringify({ error }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const newRecord = { ...record, created_at: new Date().toISOString() };

    const response = await fetch(`${url}/rest/v1/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify(newRecord),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.error("Supabase project insert error:", errData);
      return new Response(
        JSON.stringify({ error: errData.message || "Failed to save project in Supabase." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const inserted = await response.json();
    return new Response(JSON.stringify({ project: inserted[0] || newRecord }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Projects POST error:", error);
    return new Response(JSON.stringify({ error: "Failed to save project." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function PATCH(req) {
  try {
    if (!verifyAdminPassword(req)) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { url, key } = getSupabaseConfig(true);
    if (!url || !key) {
      return new Response(JSON.stringify({ error: "Supabase is not configured." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const id = typeof body.id === "string" ? body.id.trim() : "";
    if (!id) {
      return new Response(JSON.stringify({ error: "Project ID is required." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { record, error } = parseProjectBody(body);
    if (error) {
      return new Response(JSON.stringify({ error }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const response = await fetch(`${url}/rest/v1/projects?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify(record),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.error("Supabase project update error:", errData);
      return new Response(
        JSON.stringify({ error: errData.message || "Failed to update project." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const updated = await response.json();
    return new Response(JSON.stringify({ project: updated[0] || { id, ...record } }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Projects PATCH error:", error);
    return new Response(JSON.stringify({ error: "Failed to update project." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function DELETE(req) {
  try {
    if (!verifyAdminPassword(req)) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { url, key } = getSupabaseConfig(true);
    if (!url || !key) {
      return new Response(JSON.stringify({ error: "Supabase is not configured." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return new Response(JSON.stringify({ error: "Project ID is required." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const response = await fetch(`${url}/rest/v1/projects?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
    });

    if (!response.ok) {
      return new Response(JSON.stringify({ error: "Failed to delete project." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Projects DELETE error:", error);
    return new Response(JSON.stringify({ error: "Failed to delete project." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
