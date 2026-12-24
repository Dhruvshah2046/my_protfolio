# Hosted Telegram blog publishing

The production bot publishes directly to the site through Vercel and Supabase.
Your computer can be off after setup.

## One-time setup

1. In Supabase SQL Editor, run
   `supabase/migrations/001_blog_posts.sql`.
2. In the Vercel project environment variables, set these for Production.
   - `TELEGRAM_BLOG_TOKEN` — your dedicated blog bot token.
   - `SUPABASE_URL` — your Supabase project URL.
   - `SUPABASE_SERVICE_ROLE_KEY` — the project's server-side service role key.
   - `TELEGRAM_BLOG_CHAT_ID` — your private Telegram chat ID. If you already know
     it, set it now. The existing `TELEGRAM_CHAT_ID` is also accepted.
3. Deploy with the `npm run build` build command. The postbuild step registers
   the bot webhook at `https://dhruvdevelop.vercel.app/api/telegram/blog`.
4. If you need your chat ID, send `/id` to the bot after deployment. Add the
   returned ID as `TELEGRAM_BLOG_CHAT_ID` in Vercel and redeploy.

Keep tokens and service role keys in Vercel's environment variables. The blog
bot should be dedicated to this integration because Telegram allows one webhook
per bot. A new registration replaces any existing webhook for that bot.

## Publish

Send one private message to the bot in this format.

```text
/blog My article title

Topic: Web development
## Introduction
Write the opening paragraph here.

## What I built
Write the rest of the article here.
```

Topic and headings are optional. Telegram limits message length. Images and
multi-message drafts are not imported. The bot replies with the article URL
after it is saved. Blog listings and the sitemap include new posts immediately
on the next request. Google may take time to discover them.

If the bot does not reply, check the Vercel deployment logs for webhook
registration and confirm the SQL migration and environment variables are in
place. Redeploy after changing environment variables.

## Local tools

`npm run blog:test` tests message parsing. The older local
`blog:telegram` and `blog:watch` commands remain available for a separate bot
without a webhook. Telegram's polling and webhooks cannot run on the same bot
at the same time.

## Remove or restore posts

After running `supabase/migrations/002_blog_hidden_posts.sql` in Supabase SQL
Editor, use the configured private bot chat.

- `/blogs` lists visible posts and their slugs. Use `/blogs 2` for the next page.
- `/delete article-slug` removes a post from the site and sitemap.
- `/restore article-slug` restores a removed post.

Removal is reversible. Both built-in and Telegram posts can be removed.
