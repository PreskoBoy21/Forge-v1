import { Platform } from 'react-native';

import { aiAllowed } from '@/features/consent/store';
import { pickPhoto } from '@/features/food/scan';
import { platformHeader } from '@/lib/billing';
import { supabase } from '@/lib/supabase';

import type { DayTemplate } from './program';

export type PlanScanOutcome =
  | { ok: true; days: DayTemplate[] }
  | {
      ok: false;
      reason:
        | 'cancelled'
        | 'no_permission'
        | 'signed_out'
        | 'not_a_plan'
        | 'needs_consent'
        | 'ai_off'
        | 'unavailable';
    };

/** Photo or screenshot of a training plan → days with exercises. */
export async function scanPlan(
  from: 'camera' | 'library',
): Promise<PlanScanOutcome> {
  if (!supabase) return { ok: false, reason: 'unavailable' };
  const { data: s } = await supabase.auth.getSession();
  if (!s.session) return { ok: false, reason: 'signed_out' };
  if (!aiAllowed()) return { ok: false, reason: 'needs_consent' };
  // Plans are text: a bit more resolution than meal photos.
  const photo = await pickPhoto(from, 1400);
  if (!photo.ok) return photo;
  const { data, error } = await supabase.functions.invoke('scan-plan', {
    body: { imageBase64: photo.small.base64 },
    headers: platformHeader(Platform.OS),
  });
  if (error) {
    const status = (error as { context?: { status?: number } }).context?.status;
    return { ok: false, reason: status === 503 ? 'ai_off' : 'unavailable' };
  }
  const res = data as {
    error?: 'not_a_plan';
    days: {
      name: string;
      exercises: {
        name: string;
        sets: number;
        repMin: number;
        repMax: number;
      }[];
    }[];
  };
  if (res.error || !res.days?.length)
    return { ok: false, reason: 'not_a_plan' };
  return {
    ok: true,
    days: res.days.map((d) => ({
      name: d.name,
      moves: d.exercises.map((e) => ({
        name: e.name,
        sets: e.sets,
        repMin: e.repMin,
        repMax: e.repMax,
        restSec: e.repMax <= 8 ? 120 : 90,
      })),
    })),
  };
}
