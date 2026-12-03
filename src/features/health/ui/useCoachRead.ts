import { useQuery } from '@tanstack/react-query';
import { Platform } from 'react-native';

import { useProLocked } from '@/features/paywall/purchases';
import { platformHeader } from '@/lib/billing';
import { useMemo } from 'react';

import { useFood, useTargets } from '@/features/food/store';
import { nutritionSummary } from '@/features/food/nutrition';
import {
  useCoachName,
  useOnboardingDraft,
} from '@/features/onboarding/draft-store';
import { trainingSummary } from '@/features/train/stats';
import { useTrain } from '@/features/train/store';
import { useSession } from '@/features/auth/session';
import { useConsent } from '@/features/consent/store';
import { supabase } from '@/lib/supabase';

import { aiPayload, type Analysis, type Goal } from '../insights';

export type ExplainArea =
  'recovery' | 'weight' | 'body' | 'activity' | 'training' | 'nutrition';

export type CoachRead = {
  headline: string;
  summary: string;
  today: string;
  explain?: Partial<Record<ExplainArea, string>>;
};

/**
 * AI-written daily read from the `analyze-health` Edge Function, built from
 * health data + training + nutrition summaries (numbers only, no names).
 * Only runs when signed in AND the user allowed AI coaching; screens fall
 * back to rule-based insights otherwise.
 */
export function useCoachRead(analysis: Analysis, goal: Goal) {
  const coachStyle = useOnboardingDraft((s) => s.coach);
  const trainingDays = useOnboardingDraft((s) => s.trainingDays);
  const history = useTrain((s) => s.history);
  const meals = useFood((s) => s.meals);
  const targets = useTargets();
  const signedIn = useSession((s) => Boolean(s.session));
  // Nothing goes to the AI provider without permission (guideline 5.1.2(i)).
  const aiOn = useConsent((s) => s.ai === 'granted');
  const today = new Date().toISOString().slice(0, 10);

  const payload = useMemo(() => {
    const training = history.length
      ? trainingSummary(history, today, trainingDays)
      : undefined;
    const nutrition = nutritionSummary(meals, today, targets);
    return { ...aiPayload(analysis, goal), training, nutrition };
  }, [analysis, goal, history, meals, targets, today, trainingDays]);

  const hasAnything = Boolean(
    payload.readiness ||
    payload.weight ||
    payload.activity ||
    payload.training ||
    payload.nutrition,
  );

  // Web free plan: the AI coach is Pro, so don't call it at all.
  const proLocked = useProLocked();
  const coachLabel = useCoachName();
  const query = useQuery({
    queryKey: ['coach-read', payload, coachStyle, coachLabel],
    enabled: Boolean(supabase) && signedIn && aiOn && hasAnything && !proLocked,
    staleTime: 1000 * 60 * 60 * 6,
    gcTime: 1000 * 60 * 60 * 24,
    retry: false,
    queryFn: async (): Promise<CoachRead | null> => {
      if (!supabase) return null;
      const { data, error } = await supabase.functions.invoke<CoachRead>(
        'analyze-health',
        {
          body: { payload, coachStyle, coachName: coachLabel },
          headers: platformHeader(Platform.OS),
        },
      );
      if (error || !data || !('headline' in data)) return null;
      return data;
    },
  });
  // Turning AI off hides any AI text still cached from earlier.
  return aiOn ? query : { ...query, data: undefined };
}
