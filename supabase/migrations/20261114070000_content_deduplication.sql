with duplicate_rows as (
  select
    id,
    row_number() over (
      partition by lower(btrim(name)), lower(btrim(issuer)), coalesce(issued_on, date '0001-01-01'),
        coalesce(lower(nullif(btrim(credential_id), '')), '')
      order by published desc, created_at desc, id
    ) as row_number
  from public.certifications
)
delete from public.certifications as content
using duplicate_rows
where content.id = duplicate_rows.id
  and duplicate_rows.row_number > 1;

create unique index certifications_identity_unique
  on public.certifications (
    lower(btrim(name)),
    lower(btrim(issuer)),
    coalesce(issued_on, date '0001-01-01'),
    coalesce(lower(nullif(btrim(credential_id), '')), '')
  );

with duplicate_rows as (
  select
    id,
    row_number() over (
      partition by lower(btrim(title)), category, coalesce(year, 0), lower(btrim(image_path))
      order by published desc, created_at desc, id
    ) as row_number
  from public.creations
)
delete from public.creations as content
using duplicate_rows
where content.id = duplicate_rows.id
  and duplicate_rows.row_number > 1;

create unique index creations_identity_unique
  on public.creations (
    lower(btrim(title)),
    category,
    coalesce(year, 0),
    lower(btrim(image_path))
  );

with duplicate_rows as (
  select
    id,
    row_number() over (
      partition by lower(btrim(title)), kind, coalesce(year, 0), coalesce(month, 0), lower(btrim(coalesce(organizer, '')))
      order by published desc, created_at desc, id
    ) as row_number
  from public.events
)
delete from public.events as content
using duplicate_rows
where content.id = duplicate_rows.id
  and duplicate_rows.row_number > 1;

create unique index events_identity_unique
  on public.events (
    lower(btrim(title)),
    kind,
    coalesce(year, 0),
    coalesce(month, 0),
    lower(btrim(coalesce(organizer, '')))
  );

with duplicate_rows as (
  select
    id,
    row_number() over (
      partition by lower(btrim(title)), kind, coalesce(year, 0), md5(btrim(body))
      order by published desc, created_at desc, id
    ) as row_number
  from public.poems
)
delete from public.poems as content
using duplicate_rows
where content.id = duplicate_rows.id
  and duplicate_rows.row_number > 1;

create unique index poems_identity_unique
  on public.poems (lower(btrim(title)), kind, coalesce(year, 0), md5(btrim(body)));
