import { createHash } from "node:crypto";

export const siteUrl = "https://dhruvdevelop.vercel.app";
export function blogToken() {
  return process.env.TELEGRAM_BLOG_TOKEN?.trim() || "";
}
export function blogChatId() {
  return (process.env.TELEGRAM_BLOG_CHAT_ID || process.env.TELEGRAM_CHAT_ID || "").trim();
}
export function webhookSecret(token) {
  return createHash("sha256").update("portfolio-blog-webhook:" + token).digest("hex");
}
function databaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url, key } : null;
}
export async function blogDatabase(path, options = {}) {
  const config = databaseConfig();
  if (!config) throw new Error("Blog database is not configured.");
  return fetch(`${config.url}/rest/v1/${path}`, {
    ...options,
    cache: "no-store",
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
    signal: AbortSignal.timeout(10000),
  });
}
