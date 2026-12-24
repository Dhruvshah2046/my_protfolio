import { existsSync, readFileSync, writeFileSync, renameSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { parseBlogMessage } from "./blog-message.mjs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const token = process.env.TELEGRAM_BLOG_TOKEN || process.env.TELEGRAM_BLOG_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_BLOG_CHAT_ID || process.env.TELEGRAM_CHAT_ID;
const watch = process.argv.includes("--watch");
const publish = process.argv.includes("--publish");
const file = "src/data/telegram-articles.json";
const existingSource = readFileSync("src/data/articles.js", "utf8");
const staticSlugs = [...existingSource.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
if (!token || !chatId) {
  console.error("Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in .env.local first.");
  process.exit(1);
}

function git(args) {
  return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}
function publishFile() {
  if (git(["branch", "--show-current"]) !== "main") throw new Error("Publishing requires the main branch.");
  git(["fetch", "origin", "main"]);
  if (git(["rev-parse", "HEAD"]) !== git(["rev-parse", "origin/main"])) {
    throw new Error("Local main differs from origin/main. Publish the article file manually.");
  }
  git(["add", "--", file]);
  git(["commit", "--only", "-m", "Publish Telegram blog article", "--", file]);
  git(["push", "origin", "main"]);
}
async function poll(offset) {
  const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...(offset ? { offset } : {}), timeout: watch ? 20 : 0, allowed_updates: ["message"] }),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error("Telegram could not return updates. Check the bot configuration.");
  const result = await response.json();
  if (!result.ok || !Array.isArray(result.result)) throw new Error("Telegram returned an unexpected response.");
  return result.result;
}

let offset;
try {
  do {
    const updates = await poll(offset);
    const saved = JSON.parse(readFileSync(file, "utf8"));
    let count = 0;
    for (const update of updates) {
      const message = update.message;
      if (String(message?.chat?.id) === String(chatId).trim() && !saved.some((item) => item.telegramUpdateId === update.update_id)) {
        const article = parseBlogMessage(message.text, update.update_id, [...staticSlugs, ...saved.map((item) => item.slug)]);
        if (article) {
          saved.unshift(article);
          count++;
        }
      }
    }
    if (count) {
      writeFileSync(file + ".tmp", JSON.stringify(saved, null, 2) + "\n");
      renameSync(file + ".tmp", file);
      console.log(`Imported ${count} article(s) into ${file}.`);
      if (publish) {
        publishFile();
        console.log("Published to origin/main. Vercel will build the site.");
      }
    }
    if (updates.length) offset = Math.max(...updates.map((update) => update.update_id)) + 1;
    if (!watch && !updates.length) {
      if (!offset) console.log("No pending blog messages.");
      break;
    }
  } while (watch || offset);
} catch (error) {
  console.error(error.message?.startsWith("Local main") || error.message?.startsWith("Publishing requires")
    ? error.message
    : "Import or publish failed. Check the article file and Git state before restarting.");
  process.exitCode = 1;
}
