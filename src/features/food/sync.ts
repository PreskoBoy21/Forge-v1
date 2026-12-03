import { isUuid, localDate } from '@/lib/id';
import { supabase } from '@/lib/supabase';

import type { Meal, MealType } from './nutrition';
import type { CheckinRecord } from './store';

async function userId() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

/**
 * Saves (or re-saves after an edit) one meal and its items. The id is made
 * on the phone, so retries and edits update the same row.
 */
export async function pushMeal(meal: Meal): Promise<boolean> {
  const uid = await userId();
  if (!supabase || !uid || !isUuid(meal.id)) return false;
  const { error } = await supabase.from('meals').upsert(
    {
      id: meal.id,
      user_id: uid,
      eaten_at: meal.eatenAt,
      meal_type: meal.type,
      source: meal.source,
    },
    { onConflict: 'id' },
  );
  if (error) throw error;
  const { error: dErr } = await supabase
    .from('meal_items')
    .delete()
    .eq('meal_id', meal.id);
  if (dErr) throw dErr;
  if (!meal.items.length) return true;
  const { error: iErr } = await supabase.from('meal_items').insert(
    meal.items.map((i) => ({
      meal_id: meal.id,
      name: i.name,
      grams: i.grams,
      kcal_per_100g: i.kcal,
      protein_per_100g: i.protein,
      carbs_per_100g: i.carbs,
      fat_per_100g: i.fat,
      ai_confidence: i.confidence ?? null,
      user_edited: meal.source === 'manual',
    })),
  );
  if (iErr) throw iErr;
  return true;
}

export async function deleteRemoteMeal(id: string) {
  if (!supabase || !isUuid(id) || !(await userId())) return;
  await supabase.from('meals').delete().eq('id', id);
}

/** Meals of the last `days` days, for a new phone or after signing in. */
export async function pullMeals(days: number): Promise<Meal[] | null> {
  if (!supabase || !(await userId())) return null;
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const { data, error } = await supabase
    .from('meals')
    .select(
      'id,eaten_at,meal_type,source,meal_items(name,grams,kcal_per_100g,protein_per_100g,carbs_per_100g,fat_per_100g,ai_confidence)',
    )
    .gte('eaten_at', since)
    .order('eaten_at', { ascending: false });
  if (error || !data) return null;
  type Row = {
    id: string;
    eaten_at: string;
    meal_type: string;
    source: string;
    meal_items:
      | {
          name: string;
          grams: number;
          kcal_per_100g: number;
          protein_per_100g: number;
          carbs_per_100g: number;
          fat_per_100g: number;
          ai_confidence: number | null;
        }[]
      | null;
  };
  return (data as unknown as Row[]).map((m) => ({
    id: m.id,
    date: localDate(m.eaten_at),
    eatenAt: m.eaten_at,
    type: m.meal_type as MealType,
    source: m.source === 'scan' ? 'scan' : 'manual',
    synced: true,
    items: (m.meal_items ?? []).map((i) => ({
      name: i.name,
      grams: Number(i.grams),
      kcal: Number(i.kcal_per_100g),
      protein: Number(i.protein_per_100g),
      carbs: Number(i.carbs_per_100g),
      fat: Number(i.fat_per_100g),
      confidence: i.ai_confidence ?? undefined,
    })),
  }));
}

/** Local + remote, newest first; meals changed on this phone win. */
export function mergeMeals(local: Meal[], remote: Meal[]): Meal[] {
  const byId = new Map<string, Meal>();
  for (const m of remote) byId.set(m.id, m);
  for (const m of local) if (!byId.has(m.id) || !m.synced) byId.set(m.id, m);
  return [...byId.values()].sort((a, b) => (a.eatenAt < b.eatenAt ? 1 : -1));
}

export async function pushCheckin(c: CheckinRecord): Promise<boolean> {
  const uid = await userId();
  if (!supabase || !uid) return false;
  const { error } = await supabase.from('checkins').insert({
    user_id: uid,
    week_start: c.weekStart,
    avg_weight_kg: c.avgWeightKg,
    prev_avg_weight_kg: c.prevAvgWeightKg,
    kcal_change: c.kcalChange,
  });
  if (error) throw error;
  if (c.kcalChange !== 0) {
    // Record the new calorie target too (history of plan changes).
    const today = new Date().toISOString().slice(0, 10);
    const { data: t } = await supabase
      .from('nutrition_targets')
      .select('kcal,protein_g,carbs_g,fat_g')
      .eq('user_id', uid)
      .order('valid_from', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (t)
      await supabase.from('nutrition_targets').upsert(
        {
          user_id: uid,
          valid_from: today,
          kcal: t.kcal + c.kcalChange,
          protein_g: t.protein_g,
          carbs_g: Math.max(50, t.carbs_g + Math.round(c.kcalChange / 4)),
          fat_g: t.fat_g,
          reason: `weekly_checkin_${c.verdict}`,
        },
        { onConflict: 'user_id,valid_from' },
      );
  }
  return true;
}
