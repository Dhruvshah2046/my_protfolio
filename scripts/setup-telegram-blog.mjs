import { existsSync } from "node:fs";
import { blogToken, webhookSecret, siteUrl } from "../src/lib/telegram-blog.mjs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
if (!process.argv.includes("--local") && process.env.VERCEL_ENV !== "production") {
  process.exit(0);
}
const token = blogToken();
if (!token) {
  console.log("Telegram blog webhook skipped: TELEGRAM_BLOG_TOKEN is not configured.");
  process.exit(0);
}
try {
  const response = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url: `${siteUrl}/api/telegram/blog`,
      secret_token: webhookSecret(token),
      allowed_updates: ["message"],
    }),
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error("Webhook registration failed.");
  console.log("Telegram blog webhook registered.");
} catch {
  console.error("Telegram blog webhook registration failed. Run npm run blog:setup to retry.");
  process.exitCode = 1;
}
