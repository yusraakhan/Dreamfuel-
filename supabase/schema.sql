-- ============================================================
-- Dreamfuel database schema
-- HOW TO RUN: Supabase dashboard -> SQL Editor -> New query -> paste all of this -> Run
-- ============================================================

-- 1) Profiles (one per user)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text,
  age int,
  created_at timestamptz not null default now()
);

-- 2) Saved roadmaps
create table if not exists public.roadmaps (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  input jsonb not null,
  result jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists roadmaps_user_idx on public.roadmaps (user_id, created_at desc);

-- 3) Progress (which action steps are ticked)
create table if not exists public.progress (
  id bigint generated always as identity primary key,
  roadmap_id uuid not null references public.roadmaps (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  step_index int not null,
  done boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (roadmap_id, step_index)
);

-- ============================================================
-- Row Level Security: each user can only touch their own rows.
-- THIS IS IMPORTANT. Without it, anyone with your public key could read everything.
-- ============================================================
alter table public.profiles enable row level security;
alter table public.roadmaps enable row level security;
alter table public.progress enable row level security;

drop policy if exists "profiles own rows" on public.profiles;
create policy "profiles own rows" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "roadmaps own rows" on public.roadmaps;
create policy "roadmaps own rows" on public.roadmaps
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "progress own rows" on public.progress;
create policy "progress own rows" on public.progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Auto-create a profile row when someone signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
