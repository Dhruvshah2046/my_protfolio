# Telegram blog publishing

The blog includes a local Telegram importer. It can publish new posts through the
repository's existing GitHub-to-Vercel deployment. The computer running the
watcher needs to stay online. This is not a hosted bot service.

## Setup

1. Create a dedicated bot with BotFather, or use the existing contact notification
   bot if nothing else is receiving its updates.
2. Create or open `.env.local` in the repository root. Set
   `TELEGRAM_BLOG_BOT_TOKEN` and `TELEGRAM_BLOG_CHAT_ID` there. The importer also
   accepts the existing `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` values.
   Keep the token in the local environment and out of Git.
3. Open the bot chat and send a message in this format.

```text
/blog My article title

Topic: Web development
## Introduction
Write the opening paragraph here.

## What I built
Write the rest of the article here.
```

The topic line and section headings are optional. Send the entire article as one
text message, within Telegram's message length limit. Only messages from the
configured chat are imported. Images and multi-message drafts are not imported.

## Publish

Use Node.js 20.12 or newer and run from the repository root.

- `npm run blog:telegram` imports pending messages into
  `src/data/telegram-articles.json` for review. Commit and deploy the file when ready.
- `npm run blog:watch` polls continuously and automatically commits and pushes
  new articles to `origin/main`. Start it before sending messages. Vercel builds
  each pushed change. Stop it with Ctrl+C.
- `npm run blog:test` runs the message parser tests.

Automatic publishing requires the local `main` branch to match `origin/main`.
The watcher stops if publishing fails. Check the JSON file and Git status before
restarting. If a commit succeeded but the push failed, push that commit manually.
The importer consumes Telegram updates, so do not run it alongside another
receiver for the same bot. Telegram retains pending updates for up to 24 hours.

A new article gets its own URL, metadata and sitemap entry on the next build.
Google may take time to discover it.
