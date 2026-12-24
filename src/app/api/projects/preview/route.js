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

function isBlockedHostname(hostname) {
  const lower = hostname.toLowerCase();
  if (lower === "localhost" || lower === "::1" || lower.endsWith(".local")) return true;
  if (/^127\./.test(lower) || /^10\./.test(lower) || /^192\.168\./.test(lower)) return true;
  if (/^169\.254\./.test(lower) || /^0\./.test(lower)) return true;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(lower)) return true;
  return false;
}

function extractMeta(html, names) {
  for (const name of names) {
    const propRegex = new RegExp(
      `<meta[^>]+(?:property|name)=["']${name}["'][^>]+content=["']([^"']+)["']`,
      "i"
    );
    const revRegex = new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${name}["']`,
      "i"
    );
    const match = html.match(propRegex) || html.match(revRegex);
    if (match?.[1]) return match[1].trim();
  }
  return "";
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

    const body = await req.json();
    const rawUrl = typeof body.url === "string" ? body.url.trim() : "";

    let parsed;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return new Response(JSON.stringify({ error: "Please enter a valid http(s) URL." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if ((parsed.protocol !== "https:" && parsed.protocol !== "http:") || isBlockedHostname(parsed.hostname)) {
      return new Response(JSON.stringify({ error: "URL host is not allowed." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const response = await fetch(parsed.toString(), {
      headers: { "User-Agent": "PortfolioMetadataBot/1.0" },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return new Response(JSON.stringify({ error: `Could not fetch site (${response.status}).` }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const html = (await response.text()).slice(0, 150000);
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);

    const title = extractMeta(html, ["og:title", "twitter:title"]) || titleMatch?.[1]?.trim() || parsed.hostname;
    const overview = extractMeta(html, ["og:description", "twitter:description", "description"]) || "";
    let img = extractMeta(html, ["og:image", "twitter:image"]) || "";

    if (img && img.startsWith("/")) {
      img = `${parsed.origin}${img}`;
    }

    return new Response(JSON.stringify({ title, overview, img }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Preview metadata error:", error);
    return new Response(JSON.stringify({ error: "Could not auto-fetch metadata from that URL." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
