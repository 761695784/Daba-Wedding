-- ============================================================================
-- SCHEMA SUPABASE (PostgreSQL + RLS) — DABA DIARRA & DANIEL DIONE
-- Prêt pour la mise en production sans modifier l'architecture des composants.
-- ============================================================================

create type public.site_mode as enum ('before', 'during', 'after');
create type public.chapter_status as enum (
  'draft', 'upcoming', 'ongoing', 'completed',
  'preparing', 'partial', 'published', 'private'
);
create type public.visibility_level as enum (
  'public', 'guests', 'family_private', 'couple_only', 'admin'
);
create type public.moderation_status as enum ('pending', 'approved', 'hidden');

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  mode public.site_mode not null default 'before',
  experience_title text not null,
  tagline text not null,
  wedding_date_utc timestamptz not null default '2027-01-16T10:00:00Z',
  timezone text not null default 'Africa/Dakar',
  allow_search_indexing boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.wedding_chapters (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  roman_numeral text not null,
  sort_order int not null default 1,
  title text not null,
  subtitle text not null,
  atmosphere text not null,
  status public.chapter_status not null default 'upcoming',
  visibility public.visibility_level not null default 'public',
  date_label text not null,
  time_label text,
  venue_label text,
  cover_storage_path text,
  introduction text,
  waiting_message text,
  allow_downloads boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.media_items (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid references public.wedding_chapters(id) on delete cascade,
  title text not null,
  caption text,
  anecdote text,
  storage_path text not null,
  aspect text not null default 'landscape',
  featured boolean not null default false,
  is_published boolean not null default false,
  allow_download boolean not null default false,
  visibility public.visibility_level not null default 'public',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Invitations individuelles avec jeton aléatoire cryptographique (non énumérable)
create table if not exists public.guest_invitations (
  id uuid primary key default gen_random_uuid(),
  token text unique not null default encode(gen_random_bytes(18), 'base64url'),
  guest_name text not null,
  salutation text not null,
  family_group text,
  invited_chapter_slugs text[] not null default '{}',
  max_companions int not null default 1,
  personal_message text,
  created_at timestamptz not null default now()
);

create table if not exists public.rsvp_submissions (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid unique references public.guest_invitations(id) on delete set null,
  guest_name text not null,
  contact_value text not null,
  attending boolean not null,
  ceremony_slugs text[] not null default '{}',
  companions_count int not null default 0 check (companions_count >= 0 and companions_count <= 10),
  companions_names text,
  note text,
  message_to_couple text,
  submitted_at timestamptz not null default now()
);

create table if not exists public.guestbook_entries (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  relation_label text,
  category text not null default 'felicitations',
  message text not null,
  photo_storage_path text,
  audio_storage_path text,
  moderation_status public.moderation_status not null default 'pending',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.media_contributions (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  chapter_slug text not null,
  media_type text not null check (media_type in ('photo', 'video')),
  storage_path text not null,
  caption text,
  moderation_status public.moderation_status not null default 'pending',
  submitted_at timestamptz not null default now()
);

-- Lettres privées du couple avec déverrouillage STRICTEMENT contrôlé côté serveur
create table if not exists public.private_letters (
  id uuid primary key default gen_random_uuid(),
  milestone_label text not null,
  title text not null,
  unlock_at timestamptz not null,
  author_label text not null,
  sealed_excerpt text not null,
  content text not null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (Exemples essentiels)
-- ============================================================================
alter table public.wedding_chapters enable row level security;
alter table public.guest_invitations enable row level security;
alter table public.rsvp_submissions enable row level security;
alter table public.guestbook_entries enable row level security;
alter table public.media_contributions enable row level security;
alter table public.private_letters enable row level security;

-- Lecture publique uniquement sur les chapitres publics non brouillons
create policy "Public read published chapters"
  on public.wedding_chapters for select
  using (visibility = 'public' and status not in ('draft', 'private'));

-- Lecture publique uniquement sur le livre d'or validé
create policy "Public read approved guestbook"
  on public.guestbook_entries for select
  using (moderation_status = 'approved');

-- Déverrouillage côté serveur uniquement pour le couple authentifié ET date atteinte
create policy "Couple read unlocked private letters"
  on public.private_letters for select
  using (
    auth.jwt() ->> 'role' = 'couple_admin'
    and now() >= unlock_at
  );

-- Les invités ne peuvent jamais lister les autres invitations ou RSVPs.
-- L'accès par jeton passe par une RPC / Route Handler serveur dédiée.
