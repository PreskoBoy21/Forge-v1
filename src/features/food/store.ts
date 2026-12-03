import { useMemo } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import {
  useOnboardingDraft,
  type OnboardingDraft,
} from '@/features/onboarding/draft-store';
import {
  calcTargets,
  weeklyCheckin,
  type CheckinResult,
  type PlanGoal,
} from '@/features/plan/engine';
import { deviceStorage } from '@/lib/storage';

import type { DayPoint } from '../health/types';
import {
  adjustTargets,
  dayTotals,
  weekStart,
  weeklyWindows,
  type Meal,
} from './nutrition';
import {
  deleteRemoteMeal,
  mergeMeals,
  pullMeals,
  pushCheckin,
  pushMeal,
} from './sync';
import { pushSettings } from '@/features/settings/sync';
import { isUuid, localDate, uuid } from '@/lib/id';
import { track } from '@/lib/telemetry';

/** A food saved as favourite: one item with its usual portion. */
export type FavoriteFood = {
  name: string;
  grams: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
};

const KEEP_DAYS = 400;

export type CheckinRecord = CheckinResult & {
  weekStart: string;
  avgWeightKg: number;
  prevAvgWeightKg: number;
};

type FoodState = {
  meals: Meal[];
  kcalAdjust: number;
  checkins: CheckinRecord[];
  favorites: FavoriteFood[];
  /** Last deleted meal, for "Undo". */
  lastRemoved: Meal | null;
  addMeal: (meal: Omit<Meal, 'id' | 'synced'>) => void;
  removeMeal: (id: string) => void;
  undoRemove: () => void;
  updateMeal: (
    id: string,
    items: Meal['items'],
    patch?: Partial<Pick<Meal, 'type' | 'date' | 'eatenAt'>>,
  ) => void;
  toggleFavorite: (f: FavoriteFood) => void;
  markSynced: (id: string) => void;
  applyCheckin: (c: CheckinRecord) => void;
};

export const useFood = create<FoodState>()(
  persist(
    (set, get) => ({
      meals: [],
      kcalAdjust: 0,
      checkins: [],
      favorites: [],
      lastRemoved: null,
      addMeal: (m) => {
        const meal: Meal = { ...m, id: uuid(), synced: false };
        track('meal_saved', { source: m.source, items: m.items.length });
        // keep about a year on the device (History screen)
        const cutoff = localDate(new Date(Date.now() - KEEP_DAYS * 864e5));
        set({
          meals: [meal, ...get().meals.filter((x) => x.date >= cutoff)],
        });
        void pushMeal(meal)
          .then((ok) => ok && get().markSynced(meal.id))
          .catch(() => undefined);
      },
      removeMeal: (id) => {
        const meal = get().meals.find((m) => m.id === id) ?? null;
        set({
          meals: get().meals.filter((m) => m.id !== id),
          lastRemoved: meal,
        });
        void deleteRemoteMeal(id).catch(() => undefined);
      },
      undoRemove: () => {
        const meal = get().lastRemoved;
        if (!meal) return;
        const back = { ...meal, synced: false };
        set({
          meals: [back, ...get().meals].sort((a, b) =>
            a.eatenAt < b.eatenAt ? 1 : -1,
          ),
          lastRemoved: null,
        });
        void pushMeal(back)
          .then((ok) => ok && get().markSynced(back.id))
          .catch(() => undefined);
      },
      updateMeal: (id, items, patch) => {
        const meals = get().meals.map((m) =>
          m.id === id ? { ...m, ...patch, items, synced: false } : m,
        );
        set({ meals });
        const meal = meals.find((m) => m.id === id);
        if (meal)
          void pushMeal(meal)
            .then((ok) => ok && get().markSynced(id))
            .catch(() => undefined);
      },
      toggleFavorite: (f) => {
        const key = f.name.trim().toLowerCase();
        const has = get().favorites.some(
          (x) => x.name.trim().toLowerCase() === key,
        );
        set({
          favorites: has
            ? get().favorites.filter((x) => x.name.trim().toLowerCase() !== key)
            : [{ ...f, name: f.name.trim() }, ...get().favorites].slice(0, 100),
        });
        void pushSettings().catch(() => undefined);
      },
      markSynced: (id) =>
        set({
          meals: get().meals.map((m) =>
            m.id === id ? { ...m, synced: true } : m,
          ),
        }),
      applyCheckin: (c) => {
        set({
          kcalAdjust: get().kcalAdjust + c.kcalChange,
          checkins: [
            c,
            ...get().checkins.filter((x) => x.weekStart !== c.weekStart),
          ],
        });
        void pushCheckin(c).catch(() => undefined);
      },
    }),
    {
      name: 'forge-food',
      storage: deviceStorage,
      partialize: (s) => ({
        meals: s.meals,
        kcalAdjust: s.kcalAdjust,
        checkins: s.checkins,
        favorites: s.favorites,
      }),
    },
  ),
);

/** Is this food in the favourites? */
export const useIsFavorite = (name: string) =>
  useFood((s) =>
    s.favorites.some(
      (x) => x.name.trim().toLowerCase() === name.trim().toLowerCase(),
    ),
  );

let syncing = false;

/** Upload meals saved offline, then bring in meals from other phones. */
export async function syncMeals() {
  if (syncing) return;
  syncing = true;
  try {
    const fixed = useFood
      .getState()
      .meals.map((m) =>
        isUuid(m.id) ? m : { ...m, id: uuid(), synced: false },
      );
    useFood.setState({ meals: fixed });
    for (const m of fixed.filter((x) => !x.synced)) {
      const ok = await pushMeal(m).catch(() => false);
      if (ok) useFood.getState().markSynced(m.id);
    }
    const remote = await pullMeals(KEEP_DAYS).catch(() => null);
    if (remote)
      useFood.setState({ meals: mergeMeals(useFood.getState().meals, remote) });
  } finally {
    syncing = false;
  }
}

export function planGoal(d: Pick<OnboardingDraft, 'goal'>): PlanGoal {
  return d.goal === 'both' || !d.goal ? 'recomp' : d.goal;
}

export function baseTargets(d: OnboardingDraft) {
  const age = d.birthYear ? new Date().getFullYear() - d.birthYear : 24;
  return calcTargets({
    sex: d.sex ?? 'male',
    age: Math.max(18, age),
    heightCm: d.heightCm,
    weightKg: d.weightKg,
    trainingDays: d.trainingDays,
    goal: planGoal(d),
  });
}

/** Current daily targets = onboarding plan + check-in adjustments. */
export function useTargets() {
  const draft = useOnboardingDraft();
  const kcalAdjust = useFood((s) => s.kcalAdjust);
  return useMemo(
    () => adjustTargets(baseTargets(draft), kcalAdjust),
    [draft, kcalAdjust],
  );
}

export function useToday() {
  const meals = useFood((s) => s.meals);
  const targets = useTargets();
  return useMemo(() => {
    const date = localDate();
    const eaten = dayTotals(meals, date);
    return {
      date,
      eaten,
      targets,
      meals: meals.filter((m) => m.date === date),
    };
  }, [meals, targets]);
}

/**
 * This week's check-in (null when it's already done or there aren't
 * enough weigh-ins). Uses the engine's weekly rule.
 */
export function computeCheckin(
  days: DayPoint[],
  draft: OnboardingDraft,
  kcalAdjust: number,
  checkins: CheckinRecord[],
  today: string,
): CheckinRecord | { missing: number } | null {
  const ws = weekStart(today);
  if (checkins.some((c) => c.weekStart === ws)) return null;
  const win = weeklyWindows(days, today);
  if (!win) {
    const recent = days.filter(
      (d) =>
        d.weightKg !== undefined &&
        d.date >
          new Date(Date.parse(today) - 7 * 864e5).toISOString().slice(0, 10),
    ).length;
    return { missing: Math.max(1, 3 - recent) };
  }
  const base = baseTargets(draft);
  const current = adjustTargets(base, kcalAdjust);
  const prev = checkins[0];
  const r = weeklyCheckin({
    goal: planGoal(draft),
    sex: draft.sex ?? 'male',
    bmr: base.bmr,
    currentKcal: current.kcal,
    avgWeightKg: win.avgWeightKg,
    prevAvgWeightKg: win.prevAvgWeightKg,
    previousWeekTooSlow: prev?.tooSlow ?? false,
  });
  return { ...r, ...win, weekStart: ws };
}
