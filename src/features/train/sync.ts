import { isUuid } from '@/lib/id';
import { supabase } from '@/lib/supabase';

import type { WorkoutLog } from './program';

let exerciseIds: Record<string, string> | null = null;

async function idsByName() {
  if (exerciseIds || !supabase) return exerciseIds ?? {};
  const { data, error } = await supabase.from('exercises').select('id,name');
  if (error) throw error;
  exerciseIds = Object.fromEntries(data.map((e) => [e.name, e.id]));
  return exerciseIds;
}

async function uid() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

/**
 * Saves one finished workout + its sets. Safe to retry: the workout id is
 * made on the phone, so a retry updates the same row instead of failing.
 * Returns false when signed out.
 */
export async function pushWorkout(log: WorkoutLog): Promise<boolean> {
  const user = await uid();
  if (!supabase || !user || !isUuid(log.id)) return false;
  const ids = await idsByName();

  const { error } = await supabase.from('workouts').upsert(
    {
      id: log.id,
      user_id: user,
      date: log.date,
      day_name: log.dayName,
      status: 'done',
    },
    { onConflict: 'id' },
  );
  if (error) throw error;

  const { error: dErr } = await supabase
    .from('workout_sets')
    .delete()
    .eq('workout_id', log.id);
  if (dErr) throw dErr;
  const rows = log.sets.map((s) => ({
    workout_id: log.id,
    exercise_id: ids[s.exercise] ?? null,
    exercise_name: s.exercise,
    set_index: s.setIndex,
    actual_weight_kg: s.weightKg,
    actual_reps: s.reps,
    target_reps_min: s.repMin,
    target_reps_max: s.repMax,
  }));
  if (rows.length) {
    const { error: sErr } = await supabase.from('workout_sets').insert(rows);
    if (sErr) throw sErr;
  }
  return true;
}

export async function deleteRemoteWorkout(id: string) {
  if (!supabase || !isUuid(id) || !(await uid())) return;
  await supabase.from('workouts').delete().eq('id', id);
}

/** Loads the last year of workouts (new phone, after signing in again). */
export async function pullWorkouts(): Promise<WorkoutLog[] | null> {
  if (!supabase || !(await uid())) return null;
  const since = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10);
  const { data: workouts, error } = await supabase
    .from('workouts')
    .select('id,date,day_name')
    .eq('status', 'done')
    .gte('date', since)
    .order('date', { ascending: false });
  if (error) return null;
  if (!workouts?.length) return [];
  const ids = await idsByName();
  const names = Object.fromEntries(Object.entries(ids).map(([n, i]) => [i, n]));
  const sets: {
    workout_id: string;
    exercise_id: string | null;
    exercise_name: string | null;
    set_index: number;
    actual_weight_kg: number | null;
    actual_reps: number | null;
    target_reps_min: number;
    target_reps_max: number;
  }[] = [];
  // Chunk the id list so the request URL stays short.
  for (let i = 0; i < workouts.length; i += 80) {
    const { data } = await supabase
      .from('workout_sets')
      .select(
        'workout_id,exercise_id,exercise_name,set_index,actual_weight_kg,actual_reps,target_reps_min,target_reps_max',
      )
      .in(
        'workout_id',
        workouts.slice(i, i + 80).map((w) => w.id),
      );
    if (data) sets.push(...data);
  }
  return workouts.map((w) => ({
    id: w.id,
    date: w.date,
    dayName: w.day_name,
    synced: true,
    sets: sets
      .filter((s) => s.workout_id === w.id)
      .map((s) => ({
        exercise:
          (s.exercise_id ? names[s.exercise_id] : undefined) ??
          s.exercise_name ??
          'Exercise',
        setIndex: s.set_index,
        weightKg: Number(s.actual_weight_kg ?? 0),
        reps: s.actual_reps ?? 0,
        repMin: s.target_reps_min,
        repMax: s.target_reps_max,
      }))
      .sort((a, b) =>
        a.exercise === b.exercise ? a.setIndex - b.setIndex : 0,
      ),
  }));
}

/** Local + remote, newest first; local unsynced changes win. */
export function mergeWorkouts(
  local: WorkoutLog[],
  remote: WorkoutLog[],
): WorkoutLog[] {
  const byId = new Map<string, WorkoutLog>();
  for (const w of remote) byId.set(w.id, w);
  for (const w of local)
    if (!byId.has(w.id) || !w.synced) byId.set(w.id, w);
  return [...byId.values()].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : b.id.localeCompare(a.id),
  );
}
