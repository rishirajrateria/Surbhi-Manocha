export const SCHEMA = `
create table if not exists statuses (
  id serial primary key,
  name text not null unique,
  color text not null default '#6b5b73',
  sort int not null default 0,
  is_default boolean not null default false,
  frees_slot boolean not null default false
);
create table if not exists leads (
  id serial primary key,
  kind text not null check (kind in ('booking','enquiry')),
  name text not null default '',
  phone text not null,
  email text not null default '',
  service text not null default 'not-sure',
  mode text not null default '',
  city text not null default '',
  message text not null default '',
  slot_start timestamptz,
  slot_end timestamptz,
  slot_active boolean not null default false,
  status_id int references statuses(id) on delete set null,
  payment text not null default 'unpaid' check (payment in ('unpaid','paid','refunded')),
  amount int,
  payment_ref text not null default '',
  notes text not null default '',
  page text not null default '',
  landing text not null default '',
  channel text not null default 'Direct',
  referrer text not null default '',
  campaign text not null default '',
  visitor text not null default '',
  email_sent boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- The database itself refuses a double booking.
create unique index if not exists leads_slot_once on leads (slot_start) where slot_active;
-- Internship applications keep their extra answers here.
alter table leads add column if not exists details jsonb not null default '{}'::jsonb;
create index if not exists leads_created on leads (created_at desc);
create table if not exists blocks (
  id serial primary key,
  starts timestamptz not null,
  ends timestamptz not null,
  reason text not null default ''
);
create table if not exists events (
  id bigserial primary key,
  type text not null,
  label text not null default '',
  path text not null default '',
  visitor text not null default '',
  session text not null default '',
  channel text not null default 'Direct',
  referrer text not null default '',
  campaign text not null default '',
  device text not null default '',
  city text not null default '',
  region text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists events_time on events (created_at);
create index if not exists events_type_time on events (type, created_at);
create table if not exists posts (
  id serial primary key,
  slug text not null unique,
  type text not null default 'blog' check (type in ('blog','news')),
  title text not null,
  seo_title text not null default '',
  description text not null default '',
  body text not null default '',
  cover text not null default '',
  cover_alt text not null default '',
  tags text not null default '',
  published boolean not null default false,
  published_at timestamptz,
  updated_at timestamptz not null default now()
);
create table if not exists media (
  id text primary key,
  mime text not null,
  bytes bytea not null,
  width int not null,
  height int not null,
  alt text not null default '',
  gallery boolean not null default false,
  sort int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists settings (
  key text primary key,
  value jsonb not null
);
create table if not exists throttle (
  key text not null,
  at timestamptz not null default now()
);
create index if not exists throttle_key on throttle (key, at);
`;
