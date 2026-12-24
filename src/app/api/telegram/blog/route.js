import { timingSafeEqual } from "node:crypto";
import { parseBlogMessage } from "@/lib/blog-message.mjs";
import { blogToken, blogChatId, webhookSecret, blogDatabase, siteUrl } from "@/lib/telegram-blog.mjs";
import { articles } from "@/data/articles";

export const runtime = "nodejs";

function matchesSecret(value, expected) {
  const a = Buffer.from(value || "");
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
function reply(chatId, text) {
  return Response.json({ method: "sendMessage", chat_id: chatId, text });
}

export async function POST(request) {
  const token = blogToken();
  if (!token || !matchesSecret(request.headers.get("x-telegram-bot-api-secret-token"), webhookSecret(token))) {
    return new Response(null, { status: 403 });
  }
  let update;
  try {
    update = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const message = update.message;
  const chatId = message?.chat?.id;
  const text = message?.text;
  if (!chatId || message.chat.type !== "private" || typeof text !== "string") return new Response("OK");
  if (/^\/id(?:@\w+)?\s*$/i.test(text.trim())) {
    return reply(chatId, `Your chat ID is ${chatId}. Set TELEGRAM_BLOG_CHAT_ID to this value in Vercel.`);
  }
  const owner = blogChatId();
  if (!owner || String(chatId) !== owner || !/^\/blog(?:@\w+)?\s/i.test(text.trim())) return new Response("OK");
  const article = parseBlogMessage(text, update.update_id, articles.map((item) => item.slug));
  if (!article || !Number.isSafeInteger(update.update_id)) {
    return reply(chatId, "Use /blog Title followed by a newline and the article text.");
  }
  // The update ID keeps retries idempotent and makes titles unique across posts.
  article.slug = `${article.slug}-${update.update_id}`;
  try {
    const response = await blogDatabase("blog_posts?on_conflict=telegram_update_id", {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({
        slug: article.slug,
        title: article.title,
        description: article.description,
        topic: article.topic,
        sections: article.sections,
        telegram_update_id: update.update_id,
      }),
    });
    if (!response.ok) return new Response("Blog storage unavailable", { status: 503 });
    return reply(chatId, `Published: ${siteUrl}/blog/${article.slug}`);
  } catch {
    return new Response("Blog storage unavailable", { status: 503 });
  }
}
