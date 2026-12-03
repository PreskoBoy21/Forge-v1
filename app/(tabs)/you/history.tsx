import { useQuery } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import {
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Undo2,
  Utensils,
  X,
} from '@/components/icons';
import { Screen } from '@/components/Screen';
import { SwipeRow, editDelete } from '@/components/SwipeRow';
import { Eyebrow } from '@/components/ui';
import { useSession } from '@/features/auth/session';
import { dayTotals, sumMacros, type Meal } from '@/features/food/nutrition';
import { useFood, useTargets } from '@/features/food/store';
import { useHealth } from '@/features/health/store';
import type { DayPoint } from '@/features/health/types';
import { kgLabel, type WorkoutLog } from '@/features/train/program';
import { useTrain } from '@/features/train/store';
import { localDate } from '@/lib/id';
import { supabase } from '@/lib/supabase';
import { useColors } from '@/theme/theme';

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const MEAL_LABEL: Record<Meal['type'], string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snack: 'Snack',
};

const iso = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

/** Weeks of a month, Monday first; null = padding cell. */
function monthGrid(y: number, m: number): (string | null)[][] {
  const first = new Date(y, m, 1);
  const pad = (first.getDay() + 6) % 7;
  const count = new Date(y, m + 1, 0).getDate();
  const cells: (string | null)[] = [
    ...Array<null>(pad).fill(null),
    ...Array.from({ length: count }, (_, i) => iso(y, m, i + 1)),
  ];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) =>
    cells.slice(w * 7, w * 7 + 7),
  );
}

/** Health data saved in the cloud for a month (older than the phone keeps). */
function useCloudHealth(from: string, to: string) {
  const uid = useSession((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['health_days', uid, from, to],
    enabled: Boolean(supabase && uid),
    staleTime: 10 * 60_000,
    queryFn: async (): Promise<DayPoint[]> => {
      const { data } = await supabase!
        .from('health_days')
        .select('date,weight_kg,steps,sleep_hours,resting_hr,hrv_ms')
        .gte('date', from)
        .lte('date', to);
      return (data ?? []).map((r) => ({
        date: r.date,
        weightKg: r.weight_kg ?? undefined,
        steps: r.steps ?? undefined,
        sleepHours: r.sleep_hours ?? undefined,
        restingHr: r.resting_hr ?? undefined,
        hrvMs: r.hrv_ms ?? undefined,
      }));
    },
  });
}

function Stat({ label, value }: { label: string; value?: string }) {
  return (
    <View className="w-1/2 py-2">
      <Text className="font-uiMedium text-[12px] uppercase tracking-wide text-steel">
        {label}
      </Text>
      <Text className="mt-0.5 font-display text-[22px] text-bone">
        {value ?? '–'}
      </Text>
    </View>
  );
}

function WorkoutCard({ w }: { w: WorkoutLog }) {
  const c = useColors();
  const byExercise = useMemo(() => {
    const map = new Map<string, WorkoutLog['sets']>();
    for (const s of w.sets)
      map.set(s.exercise, [...(map.get(s.exercise) ?? []), s]);
    return [...map.entries()];
  }, [w]);
  const volume = w.sets.reduce((t, s) => t + s.weightKg * s.reps, 0);
  return (
    <Card className="mt-3">
      <View className="flex-row items-center">
        <Dumbbell size={18} color={c.accent} />
        <Text className="ml-2 flex-1 font-display text-[19px] uppercase text-bone">
          {w.dayName}
        </Text>
      </View>
      <Text className="mt-0.5 font-ui text-[13px] text-steel">
        {w.sets.length} sets · {Math.round(volume).toLocaleString('en-GB')} kg
        moved
      </Text>
      {byExercise.map(([name, sets]) => (
        <View key={name} className="mt-3">
          <Text className="font-uiMedium text-[15px] text-bone">{name}</Text>
          <Text className="font-ui text-[13px] leading-[19px] text-steel">
            {sets
              .map((s) => `${kgLabel(s.weightKg)} × ${s.reps}`)
              .join('  ·  ')}
          </Text>
        </View>
      ))}
    </Card>
  );
}

/**
 * History: pick any day on the calendar to see that day's sleep, steps,
 * weight, the workout with every set, and everything eaten.
 */
export default function HistoryScreen() {
  const c = useColors();
  const params = useLocalSearchParams<{ date?: string }>();
  const today = localDate();
  const [selected, setSelected] = useState(
    params.date && /^\d{4}-\d{2}-\d{2}$/.test(params.date)
      ? params.date
      : today,
  );
  const [month, setMonth] = useState(() => {
    const d = new Date(`${selected}T12:00:00`);
    return { y: d.getFullYear(), m: d.getMonth() };
  });

  const meals = useFood((s) => s.meals);
  const lastRemoved = useFood((s) => s.lastRemoved);
  const history = useTrain((s) => s.history);
  const phoneDays = useHealth((s) => s.snapshot.days);
  const targets = useTargets();

  const grid = useMemo(() => monthGrid(month.y, month.m), [month]);
  const from = iso(month.y, month.m, 1);
  const to = iso(month.y, month.m, new Date(month.y, month.m + 1, 0).getDate());
  const { data: cloudDays } = useCloudHealth(from, to);

  const healthByDate = useMemo(() => {
    const map = new Map<string, DayPoint>();
    for (const d of cloudDays ?? []) map.set(d.date, d);
    for (const d of phoneDays) map.set(d.date, { ...map.get(d.date), ...d });
    return map;
  }, [cloudDays, phoneDays]);
  const trainedDates = useMemo(
    () => new Set(history.map((w) => w.date)),
    [history],
  );
  const mealDates = useMemo(() => new Set(meals.map((m) => m.date)), [meals]);

  const health = healthByDate.get(selected);
  const dayMeals = meals
    .filter((m) => m.date === selected)
    .sort((a, b) => (a.eatenAt < b.eatenAt ? -1 : 1));
  const workouts = history.filter((w) => w.date === selected);
  const totals = dayTotals(meals, selected);

  const shift = (n: number) =>
    setMonth(({ y, m }) => {
      const d = new Date(y, m + n, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });
  const isCurrentMonth =
    month.y === new Date().getFullYear() && month.m === new Date().getMonth();
  const title = new Date(`${selected}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <Screen scroll>
      <View className="flex-row items-start justify-between">
        <View>
          <Eyebrow>Every day you logged</Eyebrow>
          <Text className="mt-1 font-display text-[28px] uppercase tracking-wide text-bone">
            History
          </Text>
        </View>
        <Pressable
          onPress={() => router.back()}
          accessibilityLabel="Close"
          hitSlop={10}
          className="h-10 w-10 items-center justify-center rounded-full bg-graphite-900"
        >
          <X size={20} color={c.muted} />
        </Pressable>
      </View>

      {/* calendar */}
      <Card className="mt-5">
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => shift(-1)}
            accessibilityLabel="Previous month"
            hitSlop={10}
            className="h-9 w-9 items-center justify-center rounded-full bg-graphite-800"
          >
            <ChevronLeft size={18} color={c.text} />
          </Pressable>
          <Text className="font-uiSemi text-[16px] text-bone">
            {new Date(month.y, month.m, 1).toLocaleDateString('en-GB', {
              month: 'long',
              year: 'numeric',
            })}
          </Text>
          <Pressable
            onPress={() => shift(1)}
            disabled={isCurrentMonth}
            accessibilityLabel="Next month"
            hitSlop={10}
            className={`h-9 w-9 items-center justify-center rounded-full bg-graphite-800 ${isCurrentMonth ? 'opacity-30' : ''}`}
          >
            <ChevronRight size={18} color={c.text} />
          </Pressable>
        </View>
        <View className="mt-3 flex-row">
          {WEEKDAYS.map((d, i) => (
            <Text
              key={i}
              className="flex-1 text-center font-uiMedium text-[11px] text-steel"
            >
              {d}
            </Text>
          ))}
        </View>
        {grid.map((week, wi) => (
          <View key={wi} className="mt-1 flex-row">
            {week.map((date, di) => {
              if (!date) return <View key={di} className="flex-1" />;
              const future = date > today;
              const sel = date === selected;
              const trained = trainedDates.has(date);
              const ate = mealDates.has(date);
              return (
                <Pressable
                  key={date}
                  disabled={future}
                  onPress={() => setSelected(date)}
                  accessibilityLabel={date}
                  className="flex-1 items-center py-1"
                >
                  <View
                    className={`h-9 w-9 items-center justify-center rounded-full ${sel ? 'bg-molten' : date === today ? 'bg-graphite-800' : ''}`}
                  >
                    <Text
                      className={`font-uiSemi text-[14px] ${sel ? 'text-graphite-950' : future ? 'text-graphite-700' : 'text-bone'}`}
                    >
                      {Number(date.slice(8))}
                    </Text>
                  </View>
                  <View className="mt-0.5 h-1.5 flex-row gap-0.5">
                    {trained ? (
                      <View className="h-1.5 w-1.5 rounded-full bg-molten" />
                    ) : null}
                    {ate ? (
                      <View className="h-1.5 w-1.5 rounded-full bg-mint" />
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}
        <View className="mt-3 flex-row items-center">
          <View className="h-2 w-2 rounded-full bg-molten" />
          <Text className="ml-1.5 mr-4 font-ui text-[12px] text-steel">
            Workout
          </Text>
          <View className="h-2 w-2 rounded-full bg-mint" />
          <Text className="ml-1.5 font-ui text-[12px] text-steel">
            Meals logged
          </Text>
        </View>
      </Card>

      {/* selected day */}
      <Text className="mt-7 font-display text-[22px] uppercase text-bone">
        {selected === today ? 'Today' : title}
      </Text>

      <Card className="mt-3">
        <View className="flex-row flex-wrap">
          <Stat
            label="Sleep"
            value={
              health?.sleepHours !== undefined
                ? `${Math.floor(health.sleepHours)}h ${Math.round((health.sleepHours % 1) * 60)}m`
                : undefined
            }
          />
          <Stat label="Steps" value={health?.steps?.toLocaleString('en-GB')} />
          <Stat
            label="Weight"
            value={
              health?.weightKg !== undefined
                ? `${health.weightKg.toFixed(1)} kg`
                : undefined
            }
          />
          <Stat
            label="Resting HR"
            value={
              health?.restingHr !== undefined
                ? `${Math.round(health.restingHr)} bpm`
                : undefined
            }
          />
        </View>
      </Card>

      <Card className="mt-3">
        <View className="flex-row items-center">
          <Utensils size={18} color={c.accent} />
          <Text className="ml-2 font-display text-[19px] uppercase text-bone">
            Food
          </Text>
        </View>
        <View className="mt-2 flex-row flex-wrap">
          <Stat
            label="Calories"
            value={`${Math.round(totals.kcal)} / ${targets.kcal}`}
          />
          <Stat
            label="Protein"
            value={`${Math.round(totals.protein)} / ${targets.proteinG} g`}
          />
          <Stat label="Carbs" value={`${Math.round(totals.carbs)} g`} />
          <Stat label="Fat" value={`${Math.round(totals.fat)} g`} />
        </View>
        {dayMeals.length ? (
          dayMeals.map((m) => {
            const t = sumMacros(m.items);
            return (
              <SwipeRow
                key={m.id}
                className="mt-3"
                actions={editDelete(c, null, () =>
                  useFood.getState().removeMeal(m.id),
                )}
              >
                <View className="border-t border-graphite-700/60 bg-graphite-900 pb-1 pt-3">
                  <View className="flex-row items-baseline justify-between">
                    <Text className="font-uiSemi text-[15px] text-bone">
                      {MEAL_LABEL[m.type]}
                      <Text className="font-ui text-[13px] text-steel">
                        {'  '}
                        {new Date(m.eatenAt).toLocaleTimeString('en-GB', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Text>
                    </Text>
                    <Text className="font-uiSemi text-[14px] text-bone">
                      {Math.round(t.kcal)} kcal · {Math.round(t.protein)} g P
                    </Text>
                  </View>
                  {m.items.map((i, k) => (
                    <Text
                      key={`${m.id}-${k}`}
                      className="mt-0.5 font-ui text-[13px] text-steel"
                    >
                      {i.name} · {Math.round(i.grams)} g
                    </Text>
                  ))}
                </View>
              </SwipeRow>
            );
          })
        ) : (
          <Text className="mt-2 font-ui text-[14px] text-steel">
            No meals logged this day.
          </Text>
        )}
        {lastRemoved ? (
          <Pressable
            onPress={() => useFood.getState().undoRemove()}
            className="mt-3 flex-row items-center"
          >
            <Undo2 size={16} color={c.accent} />
            <Text className="ml-1.5 font-uiSemi text-[14px] text-molten">
              Undo delete
            </Text>
          </Pressable>
        ) : dayMeals.length ? (
          <Text className="mt-2 font-ui text-[12px] text-steel">
            Swipe a meal left to delete it.
          </Text>
        ) : null}
      </Card>

      {workouts.length ? (
        workouts.map((w) => <WorkoutCard key={w.id} w={w} />)
      ) : (
        <Card className="mt-3">
          <View className="flex-row items-center">
            <Dumbbell size={18} color={c.muted} />
            <Text className="ml-2 font-ui text-[14px] text-steel">
              No workout this day.
            </Text>
          </View>
        </Card>
      )}
      <View className="h-8" />
    </Screen>
  );
}
