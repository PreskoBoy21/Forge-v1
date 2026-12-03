import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { useOnboardingDraft } from '@/features/onboarding/draft-store';
import { nextWeight, pickSplit } from '@/features/plan/engine';
import { isUuid, localDate, uuid } from '@/lib/id';
import { track } from '@/lib/telemetry';
import { deviceStorage } from '@/lib/storage';

import {
  applyOverrides,
  easier,
  lastSessionFor,
  startingWeight,
  todaysDay,
  type DayTemplate,
  type EquipmentAccess,
  type LoggedSet,
  type PlanOverrides,
  type PlannedMove,
  type WorkoutLog,
} from './program';
import {
  deleteRemoteWorkout,
  mergeWorkouts,
  pullWorkouts,
  pushWorkout,
} from './sync';
import { pushSettings } from '@/features/settings/sync';

export type ActiveMove = PlannedMove & {
  targetKg: number;
  reason: 'increase' | 'deload' | 'keep' | 'first';
};

export type ActiveWorkout = {
  dayName: string;
  date: string;
  startedAt: number;
  moves: ActiveMove[];
  moveIndex: number;
  sets: LoggedSet[];
};

type TrainState = {
  history: WorkoutLog[];
  overrides: PlanOverrides;
  /** The user's own schedule (plan editor / scanned plan). null = Forge plan. */
  customPlan: DayTemplate[] | null;
  setCustomPlan: (plan: DayTemplate[] | null) => void;
  /** Day of the custom plan chosen for today (otherwise it rotates). */
  pickedDay: { date: string; index: number } | null;
  pickDay: (index: number) => void;
  removeWorkout: (id: string) => void;
  setOverride: (day: string, index: number, name: string | null) => void;
  active: ActiveWorkout | null;
  start: (easy?: boolean) => void;
  logSet: (weightKg: number, reps: number) => void;
  undoSet: () => void;
  goToMove: (index: number) => void;
  swap: (name: string) => void;
  finish: () => Promise<WorkoutLog | null>;
  discard: () => void;
  markSynced: (id: string) => void;
  setHistory: (history: WorkoutLog[]) => void;
};

const today = () => localDate();

function userContext() {
  const d = useOnboardingDraft.getState();
  return {
    split: pickSplit(d.trainingDays),
    access: (d.gym === 'home'
      ? 'home_dumbbells'
      : 'full_gym') as EquipmentAccess,
    beginner: d.experience !== 'intermediate',
    female: d.sex === 'female',
  };
}

export function targetFor(
  move: PlannedMove,
  history: WorkoutLog[],
): Pick<ActiveMove, 'targetKg' | 'reason'> {
  const last = lastSessionFor(history, move.name);
  if (!last) {
    const ctx = userContext();
    return { targetKg: startingWeight(move.name, ctx), reason: 'first' };
  }
  const n = nextWeight({ ...last, repMax: move.repMax });
  return { targetKg: n.weightKg, reason: n.reason };
}

/** Today's planned session (before starting), with target weights. */
/** Index of today's day in the custom plan (picked, else rotating). */
export function customDayIndex(
  plan: DayTemplate[],
  historyCount: number,
  picked: { date: string; index: number } | null,
): number {
  if (picked && picked.date === today() && picked.index < plan.length)
    return picked.index;
  return historyCount % plan.length;
}

export function planToday(
  history: WorkoutLog[],
  easy = false,
): { name: string; moves: ActiveMove[] } {
  const ctx = userContext();
  const st = useTrain.getState();
  const custom = st.customPlan?.filter((d) => d.moves.length) ?? [];
  const base = custom.length
    ? custom[customDayIndex(custom, history.length, st.pickedDay)]!
    : applyOverrides(
        todaysDay(ctx.split, history.length, ctx.access),
        st.overrides,
      );
  const day = easy ? easier(base) : base;
  return {
    ...day,
    moves: day.moves.map((mv) => ({ ...mv, ...targetFor(mv, history) })),
  };
}

export const useTrain = create<TrainState>()(
  persist(
    (set, get) => ({
      history: [],
      overrides: {},
      customPlan: null,
      setCustomPlan: (plan) => {
        const next = plan && plan.length ? plan : null;
        const picked = get().pickedDay;
        set({
          customPlan: next,
          pickedDay:
            next && picked && picked.index < next.length ? picked : null,
        });
        void pushSettings().catch(() => undefined);
      },
      pickedDay: null,
      pickDay: (index) => set({ pickedDay: { date: today(), index } }),
      removeWorkout: (id) => {
        set({ history: get().history.filter((w) => w.id !== id) });
        void deleteRemoteWorkout(id).catch(() => undefined);
      },
      setOverride: (day, index, name) => {
        const cur = { ...(get().overrides[day] ?? {}) };
        if (name) cur[index] = name;
        else delete cur[index];
        set({ overrides: { ...get().overrides, [day]: cur } });
        void pushSettings().catch(() => undefined);
      },
      active: null,
      start: (easy = false) => {
        if (get().active) return;
        const plan = planToday(get().history, easy);
        if (!plan.moves.length) return;
        track('workout_started', { day: plan.name, easy });
        set({
          active: {
            dayName: plan.name,
            date: today(),
            startedAt: Date.now(),
            moves: plan.moves,
            moveIndex: 0,
            sets: [],
          },
        });
      },
      logSet: (weightKg, reps) => {
        const a = get().active;
        if (!a) return;
        const mv = a.moves[a.moveIndex];
        if (!mv) return;
        const done = a.sets.filter((s) => s.exercise === mv.name).length;
        const sets = [
          ...a.sets,
          {
            exercise: mv.name,
            setIndex: done,
            weightKg,
            reps,
            repMin: mv.repMin,
            repMax: mv.repMax,
          },
        ];
        const moveIndex =
          done + 1 >= mv.sets
            ? Math.min(a.moves.length - 1, a.moveIndex + 1)
            : a.moveIndex;
        set({ active: { ...a, sets, moveIndex } });
      },
      undoSet: () => {
        const a = get().active;
        if (!a || a.sets.length === 0) return;
        const last = a.sets[a.sets.length - 1]!;
        const idx = a.moves.findIndex((m) => m.name === last.exercise);
        set({
          active: {
            ...a,
            sets: a.sets.slice(0, -1),
            moveIndex: idx >= 0 ? idx : a.moveIndex,
          },
        });
      },
      goToMove: (index) => {
        const a = get().active;
        if (!a) return;
        set({
          active: {
            ...a,
            moveIndex: Math.max(0, Math.min(a.moves.length - 1, index)),
          },
        });
      },
      swap: (name) => {
        const a = get().active;
        if (!a) return;
        const moves = a.moves.map((mv, i) => {
          if (i !== a.moveIndex) return mv;
          const next = { ...mv, name };
          return { ...next, ...targetFor(next, get().history) };
        });
        set({ active: { ...a, moves } });
      },
      finish: async () => {
        const a = get().active;
        if (!a) return null;
        if (a.sets.length === 0) {
          set({ active: null });
          return null;
        }
        const log: WorkoutLog = {
          id: uuid(),
          date: a.date,
          dayName: a.dayName,
          sets: a.sets,
          synced: false,
        };
        set({ history: [log, ...get().history], active: null });
        track('workout_finished', {
          day: a.dayName,
          sets: a.sets.length,
          minutes: Math.round((Date.now() - a.startedAt) / 60000),
        });
        void pushWorkout(log)
          .then((ok) => ok && get().markSynced(log.id))
          .catch(() => undefined);
        return log;
      },
      discard: () => set({ active: null }),
      markSynced: (id) =>
        set({
          history: get().history.map((w) =>
            w.id === id ? { ...w, synced: true } : w,
          ),
        }),
      setHistory: (history) => set({ history }),
    }),
    {
      name: 'forge-training',
      storage: deviceStorage,
      partialize: (s) => ({
        history: s.history,
        active: s.active,
        overrides: s.overrides,
        customPlan: s.customPlan,
        pickedDay: s.pickedDay,
      }),
    },
  ),
);

let syncing = false;

/**
 * Push workouts that were logged offline or before signing in, then bring
 * in the ones saved from another phone. Old local ids get a real id first.
 */
export async function syncWorkouts() {
  if (syncing) return;
  syncing = true;
  try {
    const fixed = useTrain
      .getState()
      .history.map((w) =>
        isUuid(w.id) ? w : { ...w, id: uuid(), synced: false },
      );
    useTrain.setState({ history: fixed });
    for (const w of fixed.filter((h) => !h.synced)) {
      const ok = await pushWorkout(w).catch(() => false);
      if (ok) useTrain.getState().markSynced(w.id);
    }
    const remote = await pullWorkouts().catch(() => null);
    if (remote)
      useTrain.setState({
        history: mergeWorkouts(useTrain.getState().history, remote),
      });
  } finally {
    syncing = false;
  }
}

/** @deprecated kept for callers; does the full two-way sync. */
export const syncPendingWorkouts = syncWorkouts;
