-- Supabase database schema for the developer portfolio project

-- Admin users table used to restrict access to the admin dashboard.
create table if not exists admin_users (
  user_id uuid primary key,
  role text default 'admin',
  created_at timestamp with time zone default now()
);

-- Portfolio projects
create table if not exists portfolio_projects (
  id bigint generated always as identity primary key,
  name text not null,
  description text,
  tech text[] default array[]::text[],
  image_url text,
  project_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Ready-made websites templates
create table if not exists ready_websites (
  id bigint generated always as identity primary key,
  name text not null,
  description text,
  price text,
  image_url text,
  demo_url text,
  order_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Services
create table if not exists services (
  id bigint generated always as identity primary key,
  name text not null,
  description text,
  icon text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Pricing plans
create table if not exists pricing_plans (
  id bigint generated always as identity primary key,
  name text not null,
  price text,
  features text[] default array[]::text[],
  highlight boolean default false,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Site content (hero text, contact info, etc.)
create table if not exists site_content (
  key text primary key,
  value jsonb,
  updated_at timestamp with time zone default now()
);

-- Contact messages submitted from the contact form
create table if not exists contact_messages (
  id bigint generated always as identity primary key,
  name text,
  email text,
  phone text,
  message text,
  created_at timestamp with time zone default now()
);
