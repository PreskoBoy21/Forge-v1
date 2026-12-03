import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
  type TextStyle,
} from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import {
  ArrowLeftRight,
  Camera,
  ChevronDown,
  ChevronUp,
  ImageIcon,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Undo2,
  X,
} from '@/components/icons';
import { Screen } from '@/components/Screen';
import { Eyebrow, Pill } from '@/components/ui';
import { saveOnboarding } from '@/features/auth/save-onboarding';
import { useOnboardingDraft } from '@/features/onboarding/draft-store';
import { pickSplit } from '@/features/plan/engine';
import { EXERCISES } from '@/features/train/library';
import {
  adaptToEquipment,
  applyOverrides,
  findExercise,
  swapsFor,
  TEMPLATES,
  type DayTemplate,
  type EquipmentAccess,
  type PlannedMove,
} from '@/features/train/program';
import { scanPlan } from '@/features/train/scanPlan';
import { useTrain } from '@/features/train/store';
import { useColors } from '@/theme/theme';

const SPLIT_LABEL = {
  full_body: 'Full body',
  upper_lower: 'Upper / lower',
  ppl: 'Push / pull / legs',
} as const;

const WEB_NO_OUTLINE = (
  Platform.OS === 'web' ? { outlineStyle: 'none' } : {}
) as TextStyle;

const MAX_DAYS = 7;
const MAX_MOVES = 20;

const newMove = (name: string): PlannedMove => ({
  name,
  sets: 3,
  repMin: 8,
  repMax: 12,
  restSec: 90,
});

const SCAN_ERROR: Record<string, string> = {
  not_a_plan:
    'That doesn’t look like a training plan. Try a clear photo or a screenshot of your plan.',
  needs_consent:
    'Scanning uses AI. Turn on AI coaching in You → AI coaching first.',
  signed_out: 'Sign in to scan a plan.',
  no_permission: 'Forge needs camera access. You can allow it in Settings.',
  ai_off: 'Scanning is not available right now. Try again later.',
  unavailable: 'Could not read the plan. Check your connection and try again.',
};

/** Small round +/− control with a value in the middle. */
function Count({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  const c = useColors();
  return (
    <View className="items-center">
      <Text className="mb-1 font-uiMedium text-[11px] uppercase tracking-wide text-steel">
        {label}
      </Text>
      <View className="flex-row items-center">
        <Pressable
          onPress={() => onChange(Math.max(min, value - 1))}
          accessibilityLabel={`Less ${label}`}
          hitSlop={6}
          className="h-8 w-8 items-center justify-center rounded-full bg-graphite-800"
        >
          <Minus size={16} color={c.text} />
        </Pressable>
        <Text
          className="mx-2 min-w-[24px] text-center font-display text-[20px] text-bone"
          style={{ fontVariant: ['tabular-nums'] }}
        >
          {value}
        </Text>
        <Pressable
          onPress={() => onChange(Math.min(max, value + 1))}
          accessibilityLabel={`More ${label}`}
          hitSlop={6}
          className="h-8 w-8 items-center justify-center rounded-full bg-graphite-800"
        >
          <Plus size={16} color={c.text} />
        </Pressable>
      </View>
    </View>
  );
}

/** Search the library, or add any name as a custom exercise. */
function ExercisePicker({
  access,
  onPick,
  onClose,
  current,
}: {
  access: EquipmentAccess;
  onPick: (name: string) => void;
  onClose: () => void;
  current?: string;
}) {
  const c = useColors();
  const [q, setQ] = useState('');
  const query = q.trim();
  const results = useMemo(() => {
    const ql = query.toLowerCase();
    const base = current
      ? [
          ...swapsFor(current, access, 6),
          ...EXERCISES.filter((e) => e.name !== current),
        ]
      : EXERCISES;
    const seen = new Set<string>();
    return base
      .filter((e) => (seen.has(e.name) ? false : seen.add(e.name)))
      .filter(
        (e) =>
          !ql ||
          e.name.toLowerCase().includes(ql) ||
          e.muscle.toLowerCase().includes(ql),
      )
      .slice(0, ql ? 12 : 8);
  }, [query, current, access]);
  const exact = EXERCISES.some(
    (e) => e.name.toLowerCase() === query.toLowerCase(),
  );

  return (
    <View className="mb-3 mt-1 rounded-card bg-graphite-900 p-3">
      <View className="flex-row items-center rounded-btn bg-graphite-800 px-3">
        <Search size={16} color={c.muted} />
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search or type any exercise"
          placeholderTextColor={c.muted}
          autoFocus
          autoCorrect={false}
          className="ml-2 h-11 flex-1 font-ui text-[15px] text-bone"
          style={WEB_NO_OUTLINE}
        />
        <Pressable onPress={onClose} hitSlop={8} accessibilityLabel="Close">
          <X size={18} color={c.muted} />
        </Pressable>
      </View>
      <View className="mt-3 flex-row flex-wrap gap-2">
        {results.map((e) => (
          <Pill
            key={e.name}
            label={e.name}
            active={false}
            onPress={() => onPick(e.name)}
          />
        ))}
        {query.length >= 2 && !exact ? (
          <Pill
            label={`+ Add “${query.slice(0, 40)}”`}
            active
            onPress={() => onPick(query.slice(0, 60))}
          />
        ) : null}
      </View>
    </View>
  );
}

/** Editor for the user's own schedule. */
function CustomPlanEditor({ access }: { access: EquipmentAccess }) {
  const c = useColors();
  const plan = useTrain((s) => s.customPlan) ?? [];
  const setPlan = useTrain((s) => s.setCustomPlan);
  const [open, setOpen] = useState<string | null>(null);
  const [picker, setPicker] = useState<string | null>(null);

  const write = (next: DayTemplate[]) => setPlan(next);
  const editDay = (d: number, f: (day: DayTemplate) => DayTemplate) =>
    write(plan.map((day, i) => (i === d ? f(day) : day)));
  const editMove = (d: number, m: number, patch: Partial<PlannedMove>) =>
    editDay(d, (day) => ({
      ...day,
      moves: day.moves.map((mv, i) => (i === m ? { ...mv, ...patch } : mv)),
    }));
  const moveMove = (d: number, m: number, dir: -1 | 1) =>
    editDay(d, (day) => {
      const to = m + dir;
      if (to < 0 || to >= day.moves.length) return day;
      const moves = [...day.moves];
      [moves[m], moves[to]] = [moves[to]!, moves[m]!];
      return { ...day, moves };
    });

  return (
    <>
      {plan.map((day, d) => (
        <Card key={`day-${d}`} className="mt-3">
          <View className="flex-row items-center">
            <TextInput
              value={day.name}
              onChangeText={(t) =>
                editDay(d, (x) => ({ ...x, name: t.slice(0, 30) }))
              }
              placeholder={`Day ${d + 1}`}
              placeholderTextColor={c.muted}
              accessibilityLabel={`Name of day ${d + 1}`}
              className="flex-1 font-display text-[20px] uppercase text-bone"
              style={WEB_NO_OUTLINE}
            />
            <Pressable
              onPress={() => write(plan.filter((_, i) => i !== d))}
              accessibilityLabel={`Delete ${day.name || `day ${d + 1}`}`}
              hitSlop={8}
              className="ml-2 h-9 w-9 items-center justify-center rounded-full bg-graphite-800"
            >
              <Trash2 size={16} color={c.muted} />
            </Pressable>
          </View>
          <Text className="font-ui text-[12px] text-steel">
            {day.moves.length} exercise{day.moves.length === 1 ? '' : 's'} ·{' '}
            {day.moves.reduce((n, m) => n + m.sets, 0)} sets
          </Text>

          {day.moves.map((mv, m) => {
            const key = `${d}:${m}`;
            const isOpen = open === key;
            const custom = !findExercise(mv.name);
            return (
              <View
                key={key}
                className={`${m ? 'border-t' : 'mt-2 border-t'} border-graphite-700/60`}
              >
                <Pressable
                  onPress={() => {
                    setOpen(isOpen ? null : key);
                    setPicker(null);
                  }}
                  className="flex-row items-center py-3"
                >
                  <View className="flex-1">
                    <Text className="font-uiMedium text-[15px] text-bone">
                      {mv.name}
                    </Text>
                    <Text className="font-ui text-[12px] text-steel">
                      {mv.sets} ×{' '}
                      {mv.repMin === mv.repMax
                        ? mv.repMin
                        : `${mv.repMin}–${mv.repMax}`}
                      {custom ? ' · your exercise' : ''}
                    </Text>
                  </View>
                  {isOpen ? (
                    <ChevronUp size={18} color={c.accent} />
                  ) : (
                    <ChevronDown size={18} color={c.muted} />
                  )}
                </Pressable>
                {isOpen ? (
                  <View className="mb-3">
                    <View className="flex-row justify-between">
                      <Count
                        label="Sets"
                        value={mv.sets}
                        min={1}
                        max={10}
                        onChange={(v) => editMove(d, m, { sets: v })}
                      />
                      <Count
                        label="Reps from"
                        value={mv.repMin}
                        min={1}
                        max={50}
                        onChange={(v) =>
                          editMove(d, m, {
                            repMin: v,
                            repMax: Math.max(v, mv.repMax),
                          })
                        }
                      />
                      <Count
                        label="Reps to"
                        value={mv.repMax}
                        min={1}
                        max={50}
                        onChange={(v) =>
                          editMove(d, m, {
                            repMax: v,
                            repMin: Math.min(v, mv.repMin),
                          })
                        }
                      />
                    </View>
                    <View className="mt-3 flex-row flex-wrap gap-2">
                      <Pill
                        label="Swap"
                        active={picker === key}
                        onPress={() => setPicker(picker === key ? null : key)}
                      />
                      <Pressable
                        onPress={() => {
                          moveMove(d, m, -1);
                          setOpen(`${d}:${Math.max(0, m - 1)}`);
                        }}
                        disabled={m === 0}
                        accessibilityLabel="Move up"
                        className={`h-8 w-8 items-center justify-center rounded-full bg-graphite-800 ${m === 0 ? 'opacity-40' : ''}`}
                      >
                        <ChevronUp size={16} color={c.text} />
                      </Pressable>
                      <Pressable
                        onPress={() => {
                          moveMove(d, m, 1);
                          setOpen(
                            `${d}:${Math.min(day.moves.length - 1, m + 1)}`,
                          );
                        }}
                        disabled={m === day.moves.length - 1}
                        accessibilityLabel="Move down"
                        className={`h-8 w-8 items-center justify-center rounded-full bg-graphite-800 ${m === day.moves.length - 1 ? 'opacity-40' : ''}`}
                      >
                        <ChevronDown size={16} color={c.text} />
                      </Pressable>
                      <Pressable
                        onPress={() => {
                          editDay(d, (x) => ({
                            ...x,
                            moves: x.moves.filter((_, i) => i !== m),
                          }));
                          setOpen(null);
                        }}
                        accessibilityLabel={`Remove ${mv.name}`}
                        className="flex-row items-center rounded-full bg-graphite-800 px-3"
                      >
                        <Trash2 size={14} color={c.bad} />
                        <Text className="ml-1.5 font-uiSemi text-[13px] text-rose">
                          Remove
                        </Text>
                      </Pressable>
                    </View>
                    {picker === key ? (
                      <ExercisePicker
                        access={access}
                        current={mv.name}
                        onClose={() => setPicker(null)}
                        onPick={(name) => {
                          editMove(d, m, { name });
                          setPicker(null);
                        }}
                      />
                    ) : null}
                  </View>
                ) : null}
              </View>
            );
          })}

          {picker === `add:${d}` ? (
            <ExercisePicker
              access={access}
              onClose={() => setPicker(null)}
              onPick={(name) => {
                editDay(d, (x) => ({
                  ...x,
                  moves: [...x.moves, newMove(name)],
                }));
                setPicker(null);
              }}
            />
          ) : day.moves.length < MAX_MOVES ? (
            <Pressable
              onPress={() => {
                setPicker(`add:${d}`);
                setOpen(null);
              }}
              className="mt-1 flex-row items-center py-3"
            >
              <Plus size={18} color={c.accent} />
              <Text className="ml-2 font-uiSemi text-[15px] text-molten">
                Add exercise
              </Text>
            </Pressable>
          ) : null}
        </Card>
      ))}

      {plan.length < MAX_DAYS ? (
        <View className="mt-4">
          <Button
            label="Add training day"
            variant="secondary"
            icon={Plus}
            onPress={() =>
              write([...plan, { name: `Day ${plan.length + 1}`, moves: [] }])
            }
          />
        </View>
      ) : null}
    </>
  );
}

/** Edit plan: Forge's plan (days per week + swaps) or the user's own schedule. */
export default function EditPlanScreen() {
  const c = useColors();
  const draft = useOnboardingDraft();
  const overrides = useTrain((s) => s.overrides);
  const setOverride = useTrain((s) => s.setOverride);
  const customPlan = useTrain((s) => s.customPlan);
  const setCustomPlan = useTrain((s) => s.setCustomPlan);
  const [open, setOpen] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanMsg, setScanMsg] = useState<string | null>(null);
  const [undo, setUndo] = useState<DayTemplate[] | null | undefined>(undefined);

  const split = pickSplit(draft.trainingDays);
  const access: EquipmentAccess =
    draft.gym === 'home' ? 'home_dumbbells' : 'full_gym';
  const days = TEMPLATES[split].map((d) => ({
    base: adaptToEquipment(d, access),
    shown: applyOverrides(adaptToEquipment(d, access), overrides),
  }));

  const setDays = (n: number) => {
    const v = Math.max(2, Math.min(6, n));
    if (v === draft.trainingDays) return;
    draft.update({ trainingDays: v });
    void saveOnboarding().catch(() => undefined);
  };

  const remember = () => setUndo(customPlan);

  const scan = async (from: 'camera' | 'library') => {
    setScanMsg(null);
    setScanning(true);
    try {
      const r = await scanPlan(from);
      if (r.ok) {
        remember();
        setCustomPlan(r.days);
        const n = r.days.reduce((t, d) => t + d.moves.length, 0);
        setScanMsg(
          `Read ${r.days.length} day${r.days.length === 1 ? '' : 's'} and ${n} exercises. Check them below and fix anything that’s off.`,
        );
      } else if (r.reason !== 'cancelled') {
        setScanMsg(SCAN_ERROR[r.reason] ?? SCAN_ERROR.unavailable!);
      }
    } finally {
      setScanning(false);
    }
  };

  const customise = () => {
    remember();
    setCustomPlan(days.map((d) => d.shown));
  };

  return (
    <Screen scroll>
      <Eyebrow>Your plan</Eyebrow>
      <Text className="mt-1 font-display text-[28px] uppercase tracking-wide text-bone">
        Edit plan
      </Text>

      {/* scan / make your own */}
      <Card className="mt-5">
        <Text className="font-uiSemi text-[16px] text-bone">
          {customPlan ? 'Your own schedule' : 'Have your own plan?'}
        </Text>
        <Text className="mt-1 font-ui text-[14px] leading-[20px] text-steel">
          {customPlan
            ? 'Add days and exercises, change sets and reps, or scan a new plan. Weights still go up from your history.'
            : 'Scan a photo or screenshot of it, or build it yourself. Forge keeps adjusting the weights.'}
        </Text>
        {scanning ? (
          <View className="mt-4 flex-row items-center">
            <ActivityIndicator color={c.accent} />
            <Text className="ml-3 font-ui text-[15px] text-steel">
              Reading your plan…
            </Text>
          </View>
        ) : (
          <View className="mt-4 flex-row gap-3">
            <View className="flex-1">
              <Button
                label="Scan photo"
                icon={Camera}
                onPress={() => void scan('camera')}
              />
            </View>
            <View className="flex-1">
              <Button
                label="Screenshot"
                icon={ImageIcon}
                variant="secondary"
                onPress={() => void scan('library')}
              />
            </View>
          </View>
        )}
        {!customPlan && !scanning ? (
          <View className="mt-3 flex-row gap-3">
            <View className="flex-1">
              <Button
                label="Edit this plan"
                variant="secondary"
                onPress={customise}
              />
            </View>
            <View className="flex-1">
              <Button
                label="Start empty"
                variant="secondary"
                onPress={() => {
                  remember();
                  setCustomPlan([{ name: 'Day 1', moves: [] }]);
                }}
              />
            </View>
          </View>
        ) : null}
        {scanMsg ? (
          <Text className="mt-3 font-ui text-[14px] leading-[20px] text-molten">
            {scanMsg}
          </Text>
        ) : null}
        {undo !== undefined ? (
          <Pressable
            onPress={() => {
              setCustomPlan(undo);
              setUndo(undefined);
              setScanMsg(null);
            }}
            className="mt-3 flex-row items-center"
          >
            <Undo2 size={16} color={c.muted} />
            <Text className="ml-2 font-uiMedium text-[14px] text-steel">
              Undo
            </Text>
          </Pressable>
        ) : null}
      </Card>

      {customPlan ? (
        <>
          <CustomPlanEditor access={access} />
          <Pressable
            onPress={() => {
              remember();
              setCustomPlan(null);
              setScanMsg(null);
            }}
            className="mb-6 mt-5 flex-row items-center justify-center py-3"
          >
            <RotateCcw size={16} color={c.muted} />
            <Text className="ml-2 font-uiMedium text-[14px] text-steel">
              Go back to Forge’s plan
            </Text>
          </Pressable>
        </>
      ) : (
        <>
          <Card className="mt-3">
            <Text className="font-uiSemi text-[16px] text-bone">
              Training days per week
            </Text>
            <View className="mt-3 flex-row items-center">
              <Pressable
                onPress={() => setDays(draft.trainingDays - 1)}
                accessibilityLabel="Fewer days"
                className="h-11 w-11 items-center justify-center rounded-full bg-graphite-800"
              >
                <Minus size={20} color={c.text} />
              </Pressable>
              <Text className="mx-6 font-display text-[32px] text-bone">
                {draft.trainingDays}
              </Text>
              <Pressable
                onPress={() => setDays(draft.trainingDays + 1)}
                accessibilityLabel="More days"
                className="h-11 w-11 items-center justify-center rounded-full bg-graphite-800"
              >
                <Plus size={20} color={c.text} />
              </Pressable>
              <Text className="ml-4 flex-1 font-ui text-[14px] text-steel">
                {SPLIT_LABEL[split]}
              </Text>
            </View>
          </Card>

          <Text className="mb-1 mt-7 font-ui text-[14px] leading-[20px] text-steel">
            Tap an exercise to swap it. Your choice sticks for every future
            workout. Weights carry on from your history for that exercise.
          </Text>

          {days.map(({ base, shown }) => (
            <Card key={base.name} className="mt-3">
              <Text className="font-display text-[20px] uppercase text-bone">
                {base.name}
              </Text>
              {shown.moves.map((mv, i) => {
                const key = `${base.name}:${i}`;
                const original = base.moves[i]!.name;
                const changed = mv.name !== original;
                const isOpen = open === key;
                const options = [
                  original,
                  ...swapsFor(original, access, 6).map((e) => e.name),
                ];
                return (
                  <View
                    key={key}
                    className={i ? 'border-t border-graphite-700/60' : ''}
                  >
                    <Pressable
                      onPress={() => setOpen(isOpen ? null : key)}
                      className="flex-row items-center py-3"
                    >
                      <View className="flex-1">
                        <Text className="font-uiMedium text-[15px] text-bone">
                          {mv.name}
                        </Text>
                        <Text className="font-ui text-[12px] text-steel">
                          {mv.sets} × {mv.repMin}–{mv.repMax}
                          {changed ? ' · swapped' : ''}
                        </Text>
                      </View>
                      <ArrowLeftRight
                        size={18}
                        color={isOpen ? c.accent : c.muted}
                      />
                    </Pressable>
                    {isOpen ? (
                      <View className="mb-3 flex-row flex-wrap gap-2">
                        {options.map((name) => (
                          <Pill
                            key={name}
                            label={name}
                            active={name === mv.name}
                            onPress={() => {
                              setOverride(
                                base.name,
                                i,
                                name === original ? null : name,
                              );
                              setOpen(null);
                            }}
                          />
                        ))}
                      </View>
                    ) : null}
                  </View>
                );
              })}
            </Card>
          ))}

          {Object.values(overrides).some((o) => Object.keys(o).length) ? (
            <Pressable
              onPress={() => useTrain.setState({ overrides: {} })}
              className="mb-6 mt-5 flex-row items-center justify-center py-3"
            >
              <RotateCcw size={16} color={c.muted} />
              <Text className="ml-2 font-uiMedium text-[14px] text-steel">
                Reset all swaps
              </Text>
            </Pressable>
          ) : (
            <View className="h-6" />
          )}
        </>
      )}
    </Screen>
  );
}
