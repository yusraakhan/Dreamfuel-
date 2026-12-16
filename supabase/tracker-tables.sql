-- Run this in Supabase SQL Editor to enable cloud sync for Orders, Safety, Habits, and Schedule
create table if not exists public.user_trackers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tracker_key text not null check (tracker_key in ('orders', 'safety', 'habits', 'schedule')),
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  unique (user_id, tracker_key)
);

alter table public.user_trackers enable row level security;

create policy "Users can manage their own trackers"
  on public.user_trackers
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
