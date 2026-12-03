-- ============================================================
-- Hireline — job portal relational schema (PostgreSQL)
-- This is the canonical data model the UI is built against.
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- Enums -------------------------------------------
create type user_role as enum ('job_seeker', 'employer', 'admin');

create type job_type as enum (
  'full_time', 'part_time', 'contract', 'internship', 'temporary'
);

create type work_mode as enum ('onsite', 'hybrid', 'remote');

create type experience_level as enum (
  'internship', 'entry', 'mid', 'senior', 'lead', 'executive'
);

create type job_status as enum ('draft', 'published', 'paused', 'closed');

create type application_status as enum (
  'applied', 'screening', 'interview', 'offer', 'hired', 'rejected', 'withdrawn'
);

create type interview_status as enum ('scheduled', 'completed', 'cancelled', 'no_show');

-- ---------- Identity -----------------------------------------
create table users (
  id            uuid primary key default gen_random_uuid(),
  email         citext not null unique,
  password_hash text   not null,
  full_name     text   not null,
  role          user_role not null default 'job_seeker',
  avatar_url    text,
  headline      text,
  location      text,
  phone         text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ---------- Companies ----------------------------------------
create table companies (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references users (id) on delete restrict,
  name        text not null,
  slug        text not null unique,
  logo_url    text,
  website     text,
  description text,
  industry    text,
  company_size text,          -- e.g. '51-200'
  founded_year int,
  location    text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index companies_owner_idx on companies (owner_id);

-- ---------- Jobs ---------------------------------------------
create table jobs (
  id              uuid primary key default gen_random_uuid(),
  company_id      uuid not null references companies (id) on delete cascade,
  posted_by       uuid not null references users (id) on delete restrict,
  title           text not null,
  slug            text not null unique,
  description     text not null,
  requirements    text[] not null default '{}',
  responsibilities text[] not null default '{}',
  location        text not null,
  work_mode       work_mode not null default 'onsite',
  job_type        job_type not null default 'full_time',
  experience_level experience_level not null default 'mid',
  category        text not null,
  salary_min      integer,
  salary_max      integer,
  salary_currency char(3) not null default 'USD',
  status          job_status not null default 'draft',
  featured        boolean not null default false,
  expires_at      timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  constraint salary_range check (
    salary_min is null or salary_max is null or salary_min <= salary_max
  )
);

create index jobs_company_idx on jobs (company_id);
create index jobs_status_idx on jobs (status);
create index jobs_category_idx on jobs (category);
create index jobs_search_idx on jobs using gin (
  to_tsvector('english', title || ' ' || description || ' ' || location)
);

-- ---------- Skills -------------------------------------------
create table skills (
  id   uuid primary key default gen_random_uuid(),
  name text not null unique
);

create table job_skills (
  job_id   uuid not null references jobs (id) on delete cascade,
  skill_id uuid not null references skills (id) on delete cascade,
  primary key (job_id, skill_id)
);

-- ---------- Applications -------------------------------------
create table applications (
  id           uuid primary key default gen_random_uuid(),
  job_id       uuid not null references jobs (id) on delete cascade,
  applicant_id uuid not null references users (id) on delete cascade,
  cover_letter text,
  resume_url   text,
  status       application_status not null default 'applied',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (job_id, applicant_id)
);

create index applications_job_idx on applications (job_id);
create index applications_applicant_idx on applications (applicant_id);
create index applications_status_idx on applications (status);

-- ---------- Saved jobs ---------------------------------------
create table saved_jobs (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references users (id) on delete cascade,
  job_id     uuid not null references jobs (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, job_id)
);

-- ---------- Interviews ---------------------------------------
create table interviews (
  id             uuid primary key default gen_random_uuid(),
  application_id uuid not null references applications (id) on delete cascade,
  scheduled_at   timestamptz not null,
  location       text,
  notes          text,
  status         interview_status not null default 'scheduled',
  created_at     timestamptz not null default now()
);

create index interviews_application_idx on interviews (application_id);

-- ---------- Notifications ------------------------------------
create table notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references users (id) on delete cascade,
  type       text not null,
  title      text not null,
  body       text,
  read       boolean not null default false,
  created_at timestamptz not null default now()
);

create index notifications_user_idx on notifications (user_id, read);
