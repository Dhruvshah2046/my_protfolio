export function parseBlogMessage(message, updateId, existingSlugs = []) {
  const text = (message || "").trim();
  const match = text.match(/^\/blog(?:@\w+)?[ \t]+([^\n]+)\n+([\s\S]+)$/i);
  if (!match) return null;
  const title = match[1].trim().slice(0, 120);
  let body = match[2].trim();
  let topic = "Development";
  const topicLine = body.match(/^Topic:[ \t]*(.+)(?:\n|$)/i);
  if (topicLine) {
    topic = topicLine[1].trim().slice(0, 50) || topic;
    body = body.slice(topicLine[0].length).trim();
  }
  if (!title || !body) return null;
  const sections = [];
  let heading = "Article";
  let lines = [];
  function flush() {
    if (lines.join("\n").trim()) sections.push({ title: heading, body: lines.join("\n").trim() });
    lines = [];
  }
  for (const line of body.split("\n")) {
    const section = line.match(/^#{1,3}\s+(.+)$/);
    if (section) {
      flush();
      heading = section[1].trim().slice(0, 120);
    } else {
      lines.push(line);
    }
  }
  flush();
  if (!sections.length) return null;
  const base = title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70) || "article";
  let slug = base;
  let suffix = 2;
  while (existingSlugs.includes(slug)) slug = `${base}-${suffix++}`;
  const summary = sections[0].body.replace(/\s+/g, " ");
  const description = summary.length <= 155 ? summary : summary.slice(0, 152).replace(/\s+\S*$/, "") + "...";
  return { slug, title, description, topic, sections, telegramUpdateId: updateId };
}
