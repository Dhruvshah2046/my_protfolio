create table if not exists public.blog_hidden_posts (
  slug text primary key,
  hidden_at timestamptz not null default now()
);

alter table public.blog_hidden_posts enable row level security;
grant select, insert, delete on public.blog_hidden_posts to service_role;
