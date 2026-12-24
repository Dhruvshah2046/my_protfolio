import { timingSafeEqual } from "node:crypto";
import { parseBlogMessage } from "@/lib/blog-message.mjs";
import { blogToken, blogChatId, webhookSecret, blogDatabase, siteUrl } from "@/lib/telegram-blog.mjs";
import { getPublishedArticles, getHiddenSlugs } from "@/lib/published-articles";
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
function commandArgument(text, command) {
  const match = text.match(new RegExp(`^/${command}(?:@\\w+)?(?:\\s+([a-z0-9-]+))?\\s*$`, "i"));
  return match ? (match[1] || "") : null;
}

async function managePosts(chatId, text) {
  const list = commandArgument(text, "blogs");
  const remove = commandArgument(text, "delete");
  const restore = commandArgument(text, "restore");
  if (list === null && remove === null && restore === null) return null;
  try {
    if (list !== null) {
      const all = await getPublishedArticles();
      const page = Math.max(1, Number.parseInt(list, 10) || 1);
      const size = 15;
      const entries = all.slice((page - 1) * size, page * size);
      return reply(chatId, entries.length
        ? `Blogs (page ${page}):\n\n${entries.map((article) => `${article.title}\n${article.slug}`).join("\n\n")}\n\nUse /delete slug to remove a post. Use /blogs ${page + 1} for the next page.`
        : "No blogs on this page.");
    }
    const slug = remove !== null ? remove : restore;
    if (!slug) return reply(chatId, "Use /delete slug or /restore slug. See /blogs for published posts.");
    if (remove !== null) {
      const all = await getPublishedArticles();
      if (!all.some((article) => article.slug === slug)) return reply(chatId, "Published blog not found.");
      const response = await blogDatabase("blog_hidden_posts?on_conflict=slug", {
        method: "POST",
        headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
        body: JSON.stringify({ slug }),
      });
      if (!response.ok) return reply(chatId, "Could not remove the blog. Check the blog migration.");
      return reply(chatId, `Removed ${slug} from the site. Use /restore ${slug} to restore it.`);
    }
    const hidden = await getHiddenSlugs();
    if (!hidden.has(slug)) return reply(chatId, "Removed blog not found.");
    const response = await blogDatabase(`blog_hidden_posts?slug=eq.${encodeURIComponent(slug)}`, { method: "DELETE" });
    if (!response.ok) return reply(chatId, "Could not restore the blog.");
    return reply(chatId, `Restored: ${siteUrl}/blog/${slug}`);
  } catch {
    return reply(chatId, "Blog storage is unavailable. Check the database migration.");
  }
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
  if (!owner || String(chatId) !== owner) return new Response("OK");
  const managed = await managePosts(chatId, text.trim());
  if (managed) return managed;
  if (!/^\/blog(?:@\w+)?\s/i.test(text.trim())) return new Response("OK");
  const article = parseBlogMessage(text, update.update_id, articles.map((item) => item.slug));
  if (!article || !Number.isSafeInteger(update.update_id)) {
    return reply(chatId, "Use /blog Title followed by a newline and the article text.");
  }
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
