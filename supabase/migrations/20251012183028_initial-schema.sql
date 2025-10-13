DROP SCHEMA IF EXISTS public CASCADE;
CREATE SCHEMA public;

-- 1) Canonical guest identity (one row per unique ID hash)
create table guest_ids (
  id uuid primary key default uuid_generate_v4(),
  hash text not null unique check (hash ~ '^[0-9a-f]{64}$'),
  first_name   text        not null,
  last_name    text        not null,
  last_accepted_waiver_at timestamptz null,
  created_at timestamptz not null default now()
);

create index  guest_ids_hash_idx on guest_ids (hash);

-- 2) Check-ins referencing the guest_id (FK)
create table  guest_checkins (
  id uuid primary key default uuid_generate_v4(),
  guest_id uuid not null references guest_ids(id) on delete restrict,
  member_id    text        not null,
  check_in_time timestamptz not null default now()
);

-- Helpful indexes
create index  guest_checkins_guest_id_idx on guest_checkins (guest_id);
create index  guest_checkins_member_idx on guest_checkins (member_id);
create index  guest_checkins_time_idx on guest_checkins (check_in_time desc);
