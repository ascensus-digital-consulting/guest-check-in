-- Minimal prototype schema: ONE table, no RLS, no triggers, no views.
create extension if not exists "pgcrypto";

create table if not exists public.guests (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),

  first_name          text not null default 'Unknown',
  last_name           text not null default 'Unknown',
  host_member_number  text not null,

  -- salted sha256 of the raw scan string
  id_hash             text not null,
  -- store a short prefix for fast lookups when re-scanning
  id_hash_prefix      text not null,

  -- OPTIONAL: let your prototype mark waiver status without another table
  last_waiver_signed_at timestamptz,
  waiver_valid_until    timestamptz
);

-- Fast “same doc under same host” upsert/lookup
create unique index if not exists guests_host_prefix_uniq
  on public.guests (host_member_number, id_hash_prefix);

create index if not exists guests_created_at_idx
  on public.guests (created_at desc);
