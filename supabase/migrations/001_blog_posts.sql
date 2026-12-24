create table if not exists public.blog_posts (
  slug text primary key,
  title text not null,
  description text not null,
  topic text not null,
  sections jsonb not null,
  telegram_update_id bigint unique not null,
  created_at timestamptz not null default now()
);

alter table public.blog_posts enable row level security;
grant select, insert on public.blog_posts to service_role;
