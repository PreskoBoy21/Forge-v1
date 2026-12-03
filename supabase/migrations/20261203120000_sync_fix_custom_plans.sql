-- Forge 1.1
-- 1. Workouts could only be saved once per day (unique user_id+date), so a
--    second session, or a retry after a half-finished upload, failed forever
--    and the workout only lived on the phone. The app now uses its own ids
--    (upsert), so the date rule is dropped.
alter table public.workouts drop constraint if exists workouts_user_id_date_key;

-- 2. Custom exercises (from the plan editor or a scanned plan) are stored by
--    name when they are not in the exercise library.
alter table public.workout_sets alter column exercise_id drop not null;
alter table public.workout_sets add column if not exists exercise_name text;
alter table public.workout_sets drop constraint if exists workout_sets_exercise_present;
alter table public.workout_sets add constraint workout_sets_exercise_present
  check (exercise_id is not null or exercise_name is not null);

-- 3. Per-user app settings that must survive sign-out / a new phone:
--    custom training plan, favourite foods, coach name.
create table if not exists public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_settings enable row level security;
drop policy if exists user_settings_own on public.user_settings;
create policy user_settings_own on public.user_settings
  for all using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
