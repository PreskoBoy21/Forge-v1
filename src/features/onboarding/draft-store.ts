import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { deviceStorage } from '@/lib/storage';

export type Sex = 'male' | 'female';
export type Goal = 'lose_fat' | 'build_muscle' | 'both';
export type Experience = 'beginner' | 'intermediate';
export type GymChain = 'basic_fit' | 'fit_for_free' | 'home' | 'other';
export type CoachPersona = 'buddy' | 'sergeant' | 'scientist';

export type OnboardingDraft = {
  goal: Goal | null;
  sex: Sex | null;
  birthYear: number | null;
  confirmed18Plus: boolean;
  heightCm: number;
  weightKg: number;
  trainingDays: number;
  experience: Experience | null;
  gym: GymChain | null;
  dietNotes: string;
  hateEating: string;
  coach: CoachPersona;
  /** The name the user gave their coach ('' = default for the style). */
  coachName: string;
};

type OnboardingState = OnboardingDraft & {
  update: (patch: Partial<OnboardingDraft>) => void;
  reset: () => void;
};

const initialDraft: OnboardingDraft = {
  goal: null,
  sex: null,
  birthYear: null,
  confirmed18Plus: false,
  heightCm: 178,
  weightKg: 80,
  trainingDays: 4,
  experience: null,
  gym: null,
  dietNotes: '',
  hateEating: '',
  coach: 'buddy',
  coachName: '',
};

export const DEFAULT_COACH_NAME: Record<CoachPersona, string> = {
  buddy: 'Max',
  sergeant: 'Sarge',
  scientist: 'Doc',
};

/** What the coach is called in the app. */
export function coachName(d: Pick<OnboardingDraft, 'coach' | 'coachName'>) {
  return d.coachName.trim() || DEFAULT_COACH_NAME[d.coach] || 'Max';
}

export const useCoachName = () =>
  useOnboardingDraft((s) =>
    coachName({ coach: s.coach, coachName: s.coachName ?? '' }),
  );

/** The user's answers; kept on the device so the plan survives restarts. */
export const useOnboardingDraft = create<OnboardingState>()(
  persist(
    (set) => ({
      ...initialDraft,
      update: (patch) => set(patch),
      reset: () => set(initialDraft),
    }),
    { name: 'forge-profile', storage: deviceStorage },
  ),
);
