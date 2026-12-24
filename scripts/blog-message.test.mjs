import test from "node:test";
import assert from "node:assert/strict";
import { parseBlogMessage } from "./blog-message.mjs";

test("parses a titled article with topic and sections", () => {
  const result = parseBlogMessage("/blog My Next.js notes\n\nTopic: Web\nIntro text.\n## Rendering\nMore text.", 42);
  assert.equal(result.slug, "my-next-js-notes");
  assert.equal(result.topic, "Web");
  assert.equal(result.sections.length, 2);
  assert.equal(result.telegramUpdateId, 42);
});
test("avoids duplicate slugs and ignores ordinary messages", () => {
  assert.equal(parseBlogMessage("hello", 1), null);
  assert.equal(parseBlogMessage("/blog Test\nBody", 2, ["test"]).slug, "test-2");
});
