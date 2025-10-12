DROP SCHEMA IF EXISTS public CASCADE;
CREATE SCHEMA public;

create table if not exists guest_checkins (
  id            uuid        primary key default uuid_generate_v4(),
  first_name    text        not null,
  last_name     text        not null,
  member_id     text        not null,
  hash          text        not null check (hash ~ '^[0-9a-f]{64}$'),
  waiver_acceptance_date timestamptz,
  check_in_time timestamptz not null default now()
);

-- Optional but useful indexes
create index if not exists guest_checkins_hash_idx on guest_checkins (hash);
create index if not exists guest_checkins_member_idx on guest_checkins (member_id);
create index if not exists guest_checkins_time_idx on guest_checkins (check_in_time desc);
