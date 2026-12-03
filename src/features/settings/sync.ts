import { useFood, type FavoriteFood } from '@/features/food/store';
import { useOnboardingDraft } from '@/features/onboarding/draft-store';
import type { DayTemplate, PlanOverrides } from '@/features/train/program';
import { useTrain } from '@/features/train/store';
import { supabase } from '@/lib/supabase';
import type { Json } from '@/types/database';

/**
 * Settings that must survive signing out or a new phone, stored as one
 * JSON row per user (table user_settings).
 */
type Settings = {
  coachName?: string;
  customPlan?: DayTemplate[] | null;
  overrides?: PlanOverrides;
  favorites?: FavoriteFood[];
};

async function uid() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

function collect(): Settings {
  const t = useTrain.getState();
  return {
    coachName: useOnboardingDraft.getState().coachName ?? '',
    customPlan: t.customPlan,
    overrides: t.overrides,
    favorites: useFood.getState().favorites,
  };
}

let timer: ReturnType<typeof setTimeout> | null = null;

/** Saves settings (debounced, so rapid edits become one request). */
export function pushSettings(): Promise<void> {
  if (timer) clearTimeout(timer);
  return new Promise((resolve) => {
    timer = setTimeout(async () => {
      timer = null;
      const user = await uid().catch(() => null);
      if (supabase && user)
        await supabase
          .from('user_settings')
          .upsert(
            {
              user_id: user,
              data: collect() as unknown as Json,
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'user_id' },
          )
          .then(
            () => undefined,
            () => undefined,
          );
      resolve();
    }, 800);
  });
}

/**
 * Loads saved settings. Only fills in what the phone doesn't have yet,
 * so changes made offline on this phone are not overwritten.
 */
export async function pullSettings() {
  const user = await uid();
  if (!supabase || !user) return;
  const { data } = await supabase
    .from('user_settings')
    .select('data')
    .eq('user_id', user)
    .maybeSingle();
  const s = (data?.data ?? null) as Settings | null;
  if (!s) {
    // First time on 1.1: save what this phone has.
    void pushSettings();
    return;
  }
  const draft = useOnboardingDraft.getState();
  if (s.coachName && !draft.coachName) draft.update({ coachName: s.coachName });
  const t = useTrain.getState();
  if (s.customPlan?.length && !t.customPlan)
    useTrain.setState({ customPlan: s.customPlan });
  if (s.overrides && !Object.keys(t.overrides).length)
    useTrain.setState({ overrides: s.overrides });
  const f = useFood.getState();
  if (s.favorites?.length) {
    const have = new Set(f.favorites.map((x) => x.name.toLowerCase()));
    useFood.setState({
      favorites: [
        ...f.favorites,
        ...s.favorites.filter((x) => !have.has(x.name.toLowerCase())),
      ],
    });
  }
}
