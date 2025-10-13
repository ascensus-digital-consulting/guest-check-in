DROP SCHEMA IF EXISTS public CASCADE;
CREATE SCHEMA public;

-- 1) Canonical guest identity (one row per unique ID hash)
create table guest_id (
  id uuid primary key default uuid_generate_v4(),
  hash text not null unique check (hash ~ '^[0-9a-f]{64}$'),
  first_name   text        not null,
  last_name    text        not null,
  last_accepted_waiver_at timestamptz null,
  created_at timestamptz not null default now()
);

create index  guest_id_hash_idx on guest_id (hash);

-- 2) Check-ins referencing the guest_id (FK)
create table  guest_checkin (
  id uuid primary key default uuid_generate_v4(),
  guest_id uuid not null references guest_id(id) on delete restrict,
  member_id    text        not null,
  check_in_time timestamptz not null default now()
);

-- Helpful indexes
create index  guest_checkin_guest_id_idx on guest_checkin (guest_id);
create index  guest_checkin_member_idx on guest_checkin (member_id);
create index  guest_checkin_time_idx on guest_checkin (check_in_time desc);
