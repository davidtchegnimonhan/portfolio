create table public.ip_bans (
  id uuid primary key default gen_random_uuid(),
  ip_hash text not null check (ip_hash ~ '^[0-9a-f]{64}$'),
  ip_encrypted text not null,
  reason text not null check (char_length(reason) between 3 and 300),
  created_by uuid not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz,
  revoked_by uuid,
  revoked_at timestamptz,
  check (expires_at is null or expires_at > created_at),
  check ((revoked_by is null) = (revoked_at is null))
);

create index ip_bans_lookup_idx
  on public.ip_bans (ip_hash, created_at desc)
  where revoked_at is null;
create index ip_bans_recent_idx
  on public.ip_bans (created_at desc);

alter table public.ip_bans enable row level security;
revoke all on table public.ip_bans from anon, authenticated;
grant all on table public.ip_bans to service_role;
