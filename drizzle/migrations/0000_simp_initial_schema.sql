create type public.app_role as enum ('superadmin', 'editor');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read their own roles" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table public.legacy_users (
  id uuid primary key default gen_random_uuid(),
  legacy_id text unique,
  email text not null unique,
  role public.app_role not null default 'editor',
  auth_user_id uuid unique,
  claimed_at timestamptz,
  created_at timestamptz not null default now()
);
grant all on public.legacy_users to service_role;
alter table public.legacy_users enable row level security;

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public
as $$ begin new.updated_at = now(); return new; end $$;

create table public.content (
  id uuid primary key default gen_random_uuid(),
  legacy_id text unique,
  wp_id integer,
  type text not null default 'post' check (type in ('post', 'page')),
  status text not null default 'published' check (status in ('draft', 'pending', 'published')),
  title text not null,
  slug text not null,
  html text,
  excerpt text,
  published_at timestamptz,
  categories jsonb not null default '[]'::jsonb,
  featured_image text,
  seo_title text,
  seo_description text,
  elementor_data text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index content_slug_idx on public.content (slug);
create index content_wp_id_idx on public.content (wp_id);
create index content_list_idx on public.content (type, status, published_at desc nulls last, created_at desc);
create index content_categories_idx on public.content using gin (categories jsonb_path_ops);
grant select (id, type, status, title, slug, html, excerpt, published_at, categories, featured_image, seo_title, seo_description, created_at, updated_at)
  on public.content to anon, authenticated;
grant all on public.content to service_role;
alter table public.content enable row level security;
create policy "Anyone can read published content" on public.content
  for select to anon, authenticated using (status = 'published');
create trigger content_set_updated_at before update on public.content
  for each row execute function public.set_updated_at();

create or replace function public.post_categories()
returns table (slug text, name text, count bigint)
language sql stable security invoker set search_path = public
as $$
  select c->>'slug', min(c->>'name'), count(*)
  from public.content, jsonb_array_elements(categories) as c
  where type = 'post' and status = 'published'
  group by c->>'slug'
  order by min(c->>'name')
$$;
grant execute on function public.post_categories() to anon, authenticated, service_role;

create table public.subscribers (
  id uuid primary key default gen_random_uuid(),
  legacy_id text unique,
  email text not null unique,
  consent_at timestamptz not null default now()
);
grant all on public.subscribers to service_role;
alter table public.subscribers enable row level security;

create table public.ads (
  id uuid primary key default gen_random_uuid(),
  legacy_id text unique,
  title text,
  image text,
  link text,
  placement text,
  active boolean not null default true
);
create index ads_placement_idx on public.ads (placement) where active;
grant select on public.ads to anon, authenticated;
grant all on public.ads to service_role;
alter table public.ads enable row level security;
create policy "Anyone can read active ads" on public.ads
  for select to anon, authenticated using (active);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  legacy_id text unique,
  order_id text unique,
  payment_id text,
  item text,
  amount integer,
  status text not null default 'created',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.payments to service_role;
alter table public.payments enable row level security;
create trigger payments_set_updated_at before update on public.payments
  for each row execute function public.set_updated_at();

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  legacy_id text unique,
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 20),
  message text not null check (char_length(message) <= 3000),
  handled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index enquiries_created_at_idx on public.enquiries (created_at desc);
grant all on public.enquiries to service_role;
alter table public.enquiries enable row level security;
create trigger enquiries_set_updated_at before update on public.enquiries
  for each row execute function public.set_updated_at();

create table public.settings (
  key text primary key,
  value jsonb
);
grant select on public.settings to anon, authenticated;
grant all on public.settings to service_role;
alter table public.settings enable row level security;
create policy "Anyone can read settings" on public.settings
  for select to anon, authenticated using (true);

create table public.redirects (
  id uuid primary key default gen_random_uuid(),
  legacy_id text unique,
  from_path text not null unique,
  to_path text not null,
  code integer not null default 301 check (code in (301, 302))
);
grant all on public.redirects to service_role;
alter table public.redirects enable row level security;