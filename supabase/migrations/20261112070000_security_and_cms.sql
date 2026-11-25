create table public.security_events (
  id bigint generated always as identity primary key,
  event_type text not null check (event_type in (
    'request_observed',
    'probe_suspected',
    'admin_login_failed',
    'admin_login_succeeded',
    'admin_access_denied',
    'admin_action',
    'contact_rejected',
    'contact_received'
  )),
  method text not null check (method in ('GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS', 'OTHER')),
  path text not null check (char_length(path) between 1 and 500),
  status smallint check (status between 100 and 599),
  ip_encrypted text,
  ip_hash text,
  country text check (country is null or country ~ '^[A-Z]{2}$'),
  user_agent text check (user_agent is null or char_length(user_agent) <= 512),
  referrer text check (referrer is null or char_length(referrer) <= 512),
  created_at timestamptz not null default now()
);

create index security_events_created_at_idx on public.security_events (created_at desc);
create index security_events_type_created_at_idx on public.security_events (event_type, created_at desc);

alter table public.security_events enable row level security;
revoke all on table public.security_events from anon, authenticated;
grant all on table public.security_events to service_role;

create function public.prune_security_events() returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  delete from public.security_events
  where created_at < now() - interval '30 days';
  return new;
end;
$$;

revoke all on function public.prune_security_events() from public, anon, authenticated;
grant execute on function public.prune_security_events() to service_role;
create trigger security_events_retention
  after insert on public.security_events
  for each statement execute function public.prune_security_events();

create table public.site_documents (
  document_key text not null check (document_key in ('site_data', 'dictionary_fr', 'dictionary_en', 'cv_contact', 'cv_fr', 'cv_en')),
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  updated_at timestamptz not null default now(),
  updated_by uuid,
  primary key (document_key)
);

alter table public.site_documents enable row level security;
revoke all on table public.site_documents from anon, authenticated;
grant select on table public.site_documents to anon, authenticated;
grant all on table public.site_documents to service_role;
create policy "Lecture publique du contenu du portfolio" on public.site_documents
  for select to anon, authenticated using (true);

create table public.contact_rate_limits (
  ip_hash text not null,
  bucket_start timestamptz not null,
  request_count integer not null check (request_count > 0),
  primary key (ip_hash, bucket_start)
);

alter table public.contact_rate_limits enable row level security;
revoke all on table public.contact_rate_limits from anon, authenticated;
grant all on table public.contact_rate_limits to service_role;

create function public.consume_contact_rate_limit(p_ip_hash text, p_limit integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  bucket timestamptz;
  accepted boolean;
begin
  if p_limit < 1 or p_window_seconds < 1 or char_length(p_ip_hash) <> 64 then
    raise exception 'Invalid rate limit parameters';
  end if;

  bucket := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  insert into public.contact_rate_limits (ip_hash, bucket_start, request_count)
  values (p_ip_hash, bucket, 1)
  on conflict (ip_hash, bucket_start) do update
    set request_count = contact_rate_limits.request_count + 1
    where contact_rate_limits.request_count < p_limit
  returning true into accepted;

  delete from public.contact_rate_limits
  where bucket_start < now() - interval '1 day';
  return coalesce(accepted, false);
end;
$$;

revoke all on function public.consume_contact_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_contact_rate_limit(text, integer, integer) to service_role;
