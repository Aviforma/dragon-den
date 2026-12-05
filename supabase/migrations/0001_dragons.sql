-- Dragon Den: core data model.
-- Public can read dragons and APPROVED owner content. Owners can write only their own
-- owner fields, which start unapproved. Admin (shop owner) manages everything with the
-- service role key or via the Supabase dashboard.

create extension if not exists pgcrypto;

-- Admin-only fields ---------------------------------------------------------
create table public.dragons (
  id               uuid primary key default gen_random_uuid(),
  -- slug is the dragon's URL (/ember). Site page names are reserved.
  slug             text not null unique
                   check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
                   check (slug not in ('shop', 'login', 'logout', 'claim', 'admin', 'account', 'api', 'auth')),
  name             text not null,
  favorite_snack   text not null default '',
  personality      text not null default '',
  description      text not null default '',
  portrait_url     text,
  second_photo_url text,
  color_primary    text not null default '#B4380F' check (color_primary   ~ '^#[0-9A-Fa-f]{6}$'),
  color_secondary  text not null default '#6B3FA0' check (color_secondary ~ '^#[0-9A-Fa-f]{6}$'),
  color_detail     text not null default '#4A3F38' check (color_detail    ~ '^#[0-9A-Fa-f]{6}$'),
  status           text not null default 'available' check (status in ('available', 'adopted')),
  etsy_url         text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- Claim codes live in their own table so they can never leak through public reads.
-- Store only a hash of the code (the plain code goes on the adoption card).
create table public.dragon_claims (
  dragon_id       uuid primary key references public.dragons(id) on delete cascade,
  code_hash       text not null,
  claimed_by      uuid references auth.users(id) on delete set null,
  claimed_at      timestamptz
);

-- Owner-editable, moderated ---------------------------------------------------
create table public.owner_profiles (
  dragon_id     uuid primary key references public.dragons(id) on delete cascade,
  owner_id      uuid not null references auth.users(id) on delete cascade,
  display_name  text not null check (char_length(display_name) between 1 and 40),
  bio           text not null default '' check (char_length(bio) <= 1000),
  approved      boolean not null default false,
  updated_at    timestamptz not null default now()
);

create table public.owner_photos (
  id            uuid primary key default gen_random_uuid(),
  dragon_id     uuid not null references public.dragons(id) on delete cascade,
  owner_id      uuid not null references auth.users(id) on delete cascade,
  storage_path  text not null,
  caption       text check (char_length(caption) <= 140),
  approved      boolean not null default false,
  created_at    timestamptz not null default now()
);
create index owner_photos_dragon_idx on public.owner_photos (dragon_id, created_at);

-- Cap owner photos at 20 per dragon.
create function public.enforce_owner_photo_limit() returns trigger
language plpgsql as $$
begin
  if (select count(*) from public.owner_photos where dragon_id = new.dragon_id) >= 20 then
    raise exception 'A dragon can have at most 20 owner photos';
  end if;
  return new;
end $$;
create trigger owner_photo_limit before insert on public.owner_photos
  for each row execute function public.enforce_owner_photo_limit();

-- Any owner edit goes back into the moderation queue.
create function public.reset_approval() returns trigger
language plpgsql as $$
begin
  if auth.role() <> 'service_role' then
    new.approved := false;
  end if;
  return new;
end $$;
create trigger owner_profiles_reset_approval before insert or update on public.owner_profiles
  for each row execute function public.reset_approval();
create trigger owner_photos_reset_approval before insert or update on public.owner_photos
  for each row execute function public.reset_approval();

-- Row-level security --------------------------------------------------------
alter table public.dragons        enable row level security;
alter table public.dragon_claims  enable row level security;  -- no policies: service role only
alter table public.owner_profiles enable row level security;
alter table public.owner_photos   enable row level security;

create policy "dragons are public" on public.dragons
  for select using (true);

create policy "approved profiles are public, owners see their own" on public.owner_profiles
  for select using (approved or owner_id = auth.uid());
create policy "owners edit their own profile" on public.owner_profiles
  for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "approved photos are public, owners see their own" on public.owner_photos
  for select using (approved or owner_id = auth.uid());
create policy "owners add photos to their dragon" on public.owner_photos
  for insert with check (
    owner_id = auth.uid()
    and exists (select 1 from public.owner_profiles p
                where p.dragon_id = owner_photos.dragon_id and p.owner_id = auth.uid())
  );
create policy "owners delete their own photos" on public.owner_photos
  for delete using (owner_id = auth.uid());

-- Owner profiles are created by the claim flow (server-side, service role), not directly.
-- Owner photo files go in a public "owner-photos" storage bucket; set that up with the claim flow.
