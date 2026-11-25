-- Portfolio : messages de contact et contenus gérés depuis le tableau de bord.
--
-- Principe de sécurité :
--   - RLS activé partout.
--   - Le public (clé anon) ne peut que LIRE les contenus publiés.
--   - Les messages et toutes les écritures passent par le serveur Next.js, avec
--     la clé service_role, après vérification que l'utilisateur connecté est
--     un administrateur. Aucune politique n'ouvre ces tables au navigateur.

-- ---------------------------------------------------------------------------
-- Messages de contact
-- ---------------------------------------------------------------------------
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  subject text check (char_length(subject) <= 200),
  body text not null check (char_length(body) between 1 and 5000),
  locale text not null default 'fr' check (locale in ('fr', 'en')),
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  -- Empreinte de l'IP (jamais l'IP en clair), pour limiter les envois répétés.
  ip_hash text,
  created_at timestamptz not null default now()
);

create index messages_created_at_idx on public.messages (created_at desc);
create index messages_ip_hash_idx on public.messages (ip_hash, created_at desc);

create table public.message_replies (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.messages (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 10000),
  created_at timestamptz not null default now()
);

create index message_replies_message_idx on public.message_replies (message_id, created_at);

alter table public.messages enable row level security;
alter table public.message_replies enable row level security;

-- ---------------------------------------------------------------------------
-- Contenus publics
-- ---------------------------------------------------------------------------
create table public.creations (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  category text not null check (category in ('flyers', 'posters', 'social', 'branding', 'other')),
  year smallint check (year between 2000 and 2100),
  image_path text not null,
  width integer check (width > 0),
  height integer check (height > 0),
  position integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.poems (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  -- « poem » : vers et strophes. « prose » : lettre ou texte suivi.
  kind text not null default 'poem' check (kind in ('poem', 'prose')),
  year smallint check (year between 1900 and 2100),
  -- Vers séparés par des retours à la ligne, strophes par une ligne vide.
  body text not null check (char_length(body) between 1 and 20000),
  position integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 200),
  issuer text not null check (char_length(issuer) between 1 and 120),
  issued_on date,
  expires_on date,
  credential_id text,
  verify_url text check (verify_url is null or verify_url ~ '^https://'),
  -- Chemin dans le stockage, ou fichier statique du site s'il commence par « / ».
  badge_path text,
  file_path text,
  position integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  kind text not null default 'hackathon' check (kind in ('hackathon', 'competition', 'community', 'campaign', 'association')),
  year smallint check (year between 2000 and 2100),
  month smallint check (month between 1 and 12),
  organizer text,
  role_fr text,
  role_en text,
  description_fr text,
  description_en text,
  photo_path text,
  -- Lien public vers une trace de l'événement (publication, article).
  link text check (link is null or link ~ '^https://'),
  position integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.creations enable row level security;
alter table public.poems enable row level security;
alter table public.certifications enable row level security;
alter table public.events enable row level security;

create policy "Lecture publique des créations publiées" on public.creations
  for select to anon, authenticated using (published);
create policy "Lecture publique des poèmes publiés" on public.poems
  for select to anon, authenticated using (published);
create policy "Lecture publique des certifications publiées" on public.certifications
  for select to anon, authenticated using (published);
create policy "Lecture publique des événements publiés" on public.events
  for select to anon, authenticated using (published);

-- ---------------------------------------------------------------------------
-- Stockage des fichiers (visuels, badges, certificats, photos)
-- ---------------------------------------------------------------------------
-- Lecture publique par URL ; l'écriture ne passe que par des URL signées
-- émises par le serveur pour un administrateur.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  15 * 1024 * 1024,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf']
)
on conflict (id) do nothing;
