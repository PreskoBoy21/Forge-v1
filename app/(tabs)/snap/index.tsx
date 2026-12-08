import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { LineChart, Progress } from '@/components/charts';
import {
  Camera,
  Coffee,
  Cookie,
  ImageIcon,
  Moon,
  Plus,
  ScanBarcode,
  Search,
  Star,
  Sun,
  Trash2,
  Undo2,
  Utensils,
  type LucideIcon,
} from '@/components/icons';
import { IconBadge, SectionHeader } from '@/components/ui';
import { Screen } from '@/components/Screen';
import { SwipeRow, editDelete } from '@/components/SwipeRow';
import { FOODS, searchFoods, type Food } from '@/features/food/foods';
import {
  foodToItem,
  searchOnline,
  useScannedFood,
} from '@/features/food/openfoodfacts';
import {
  mealTypeFor,
  sumMacros,
  type MealItem,
  type MealType,
} from '@/features/food/nutrition';
import { scanMeal, type ScanOutcome } from '@/features/food/scan';
import { CheckinCard } from '@/features/food/CheckinCard';
import { useFood, useToday, type FavoriteFood } from '@/features/food/store';
import { localDate } from '@/lib/id';
import { weightTrend } from '@/features/health/insights';
import { useAnalysis } from '@/features/health/ui/useAnalysis';
import { lastDays, shortDate } from '@/features/health/vitals';
import { FLAGS } from '@/lib/flags';
import { go } from '@/lib/nav';
import { track } from '@/lib/telemetry';
import { SourcesLink } from '@/features/sources/SourcesLink';
import { useColors } from '@/theme/theme';

const SCAN_ERROR: Record<Exclude<ScanOutcome, { ok: true }>['reason'], string> =
  {
    cancelled: '',
    no_permission:
      'Camera access is off. Allow it in Settings, or add foods below.',
    signed_out: 'Log in to use photo scan. You can still add foods below.',
    not_food: 'That doesn’t look like food. Try again or add foods below.',
    limit_reached: FLAGS.SUBSCRIPTIONS
      ? 'You’ve used this week’s 3 free photo scans. Go Pro for 30 scans a day, or add foods below.'
      : 'You’ve used today’s 10 photo scans. More tomorrow. Add foods below for now.',
    needs_consent:
      'Photo scan uses AI coaching. Turn it on in You → AI coaching, or add foods below.',
    ai_off:
      'Photo scan is switched off for a moment. Use Barcode or Search below.',
    unavailable: 'Photo scan isn’t available right now. Add foods below.',
  };

const fromFood = (f: Food): MealItem => ({
  name: f.name,
  grams: f.portion,
  kcal: f.kcal,
  protein: f.protein,
  carbs: f.carbs,
  fat: f.fat,
});

const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

const toFavorite = (i: MealItem): FavoriteFood => ({
  name: i.name,
  grams: i.grams,
  kcal: i.kcal,
  protein: i.protein,
  carbs: i.carbs,
  fat: i.fat,
});

const MEAL_ICON: Record<string, LucideIcon> = {
  breakfast: Coffee,
  lunch: Sun,
  dinner: Moon,
  snack: Cookie,
};

export default function SnapScreen() {
  const c = useColors();
  const { eaten, targets, meals } = useToday();
  const [items, setItems] = useState<MealItem[]>([]);
  const [source, setSource] = useState<'scan' | 'manual'>('manual');
  const [photo, setPhoto] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [query, setQuery] = useState('');
  const [adding, setAdding] = useState(false);
  // Set while a saved meal is loaded back into the draft for editing.
  const [editingId, setEditingId] = useState<string | null>(null);
  const [mealType, setMealType] = useState<MealType | null>(null);
  const [debounced, setDebounced] = useState('');
  const [gramsEdit, setGramsEdit] = useState<{ i: number; v: string } | null>(
    null,
  );
  const favorites = useFood((s) => s.favorites);
  const lastRemoved = useFood((s) => s.lastRemoved);
  const favKeys = useMemo(
    () => new Set(favorites.map((f) => f.name.trim().toLowerCase())),
    [favorites],
  );
  const isFav = (name: string) => favKeys.has(name.trim().toLowerCase());
  // "Undo" for a deleted meal stays for 6 seconds.
  useEffect(() => {
    if (!lastRemoved) return;
    const t = setTimeout(() => useFood.setState({ lastRemoved: null }), 6000);
    return () => clearTimeout(t);
  }, [lastRemoved]);

  // Foods coming back from the barcode screen.
  useEffect(
    () =>
      useScannedFood.subscribe((st) => {
        if (!st.pending) return;
        const item = st.pending;
        st.set(null);
        setItems((cur) => [...cur, item]);
        setMessage('Added from barcode · adjust the grams');
      }),
    [],
  );
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 400);
    return () => clearTimeout(t);
  }, [query]);
  const online = useQuery({
    queryKey: ['off-search', debounced],
    queryFn: () => searchOnline(debounced),
    enabled: debounced.length >= 3,
    staleTime: 1000 * 60 * 60,
    retry: 1,
  });

  const draft = sumMacros(items);
  const { snapshot, analysis, goal } = useAnalysis();
  const weight = analysis.weight;
  const d42 = useMemo(() => lastDays(snapshot.days, 42), [snapshot]);
  const trend = useMemo(() => {
    const byDate = new Map(
      weightTrend(snapshot.days).map((t) => [t.date, t.trend]),
    );
    return d42.map((d) => byDate.get(d.date));
  }, [snapshot, d42]);
  const goodWeight =
    weight &&
    (goal === 'build_muscle'
      ? weight.weeklyChangeKg >= 0
      : weight.weeklyChangeKg <= 0);

  const scan = async (from: 'camera' | 'library') => {
    setBusy(true);
    setMessage('');
    try {
      const r = await scanMeal(from);
      track('meal_scan', { result: r.ok ? 'ok' : r.reason });
      if (r.photoUri) setPhoto(r.photoUri);
      if (r.ok) {
        setItems(r.items);
        setSource('scan');
        setMessage(
          r.scansLeft !== null
            ? `Estimate · check the grams · ${r.scansLeft} free scans left ${FLAGS.SUBSCRIPTIONS ? 'this week' : 'today'}`
            : 'Estimate · check the grams',
        );
      } else {
        setMessage(SCAN_ERROR[r.reason]);
        if (r.reason !== 'cancelled') setAdding(true);
      }
    } catch {
      setMessage(SCAN_ERROR.unavailable);
      setAdding(true);
    } finally {
      setBusy(false);
    }
  };

  const setGrams = (index: number, delta: number) =>
    setItems((cur) =>
      cur.map((it, i) =>
        i === index ? { ...it, grams: Math.max(5, it.grams + delta) } : it,
      ),
    );

  const reset = () => {
    setEditingId(null);
    setMealType(null);
    setItems([]);
    setPhoto(undefined);
    setGramsEdit(null);
  };

  const save = () => {
    if (editingId) {
      useFood
        .getState()
        .updateMeal(
          editingId,
          items,
          mealType ? { type: mealType } : undefined,
        );
      setEditingId(null);
      setMealType(null);
      setItems([]);
      setPhoto(undefined);
      setMessage('Meal updated ✓');
      setAdding(false);
      setSource('manual');
      return;
    }
    const now = new Date();
    useFood.getState().addMeal({
      date: localDate(now),
      eatenAt: now.toISOString(),
      type: mealType ?? mealTypeFor(now.getHours()),
      source,
      items,
    });
    setMealType(null);
    setItems([]);
    setPhoto(undefined);
    setMessage('Saved ✓');
    setAdding(false);
    setSource('manual');
  };

  return (
    <Screen scroll>
      <Text className="font-display text-[28px] uppercase tracking-wide text-bone">
        Food
      </Text>

      {/* today: the 4 numbers that matter */}
      <View className="mt-4 flex-row flex-wrap" style={{ gap: 8 }}>
        {(
          [
            ['Calories', eaten.kcal, targets.kcal, 'kcal', true],
            ['Protein', eaten.protein, targets.proteinG, 'g', false],
            ['Carbs', eaten.carbs, targets.carbsG, 'g', false],
            ['Fat', eaten.fat, targets.fatG, 'g', false],
          ] as const
        ).map(([label, have, goal, unit, main]) => {
          const left = goal - have;
          return (
            <View
              key={label}
              style={{ width: '48.5%' }}
              className={`rounded-card border p-4 ${main ? 'border-molten/50 bg-graphite-900' : 'border-graphite-700/60 bg-graphite-900'}`}
            >
              <Text className="font-uiMedium text-[12px] uppercase tracking-widest text-steel">
                {label}
              </Text>
              <Text
                className={`mt-1 font-display text-[28px] ${main ? 'text-molten' : 'text-bone'}`}
                style={{ fontVariant: ['tabular-nums'] }}
              >
                {have}
                <Text className="font-ui text-[14px] text-steel">
                  {' '}
                  / {goal} {unit}
                </Text>
              </Text>
              <View className="mt-2">
                <Progress
                  value={have}
                  max={Math.max(1, goal)}
                  color={left < 0 && main ? c.warn : main ? c.accent : c.text}
                />
              </View>
              <Text
                className={`mt-1.5 font-ui text-[12px] ${left < 0 ? 'text-gold' : 'text-steel'}`}
              >
                {left >= 0 ? `${left} ${unit} left` : `${-left} ${unit} over`}
              </Text>
            </View>
          );
        })}
      </View>

      <SourcesLink topic="macros" className="mt-2" />

      {/* capture */}
      {items.length === 0 ? (
        <View className="mt-6 gap-3">
          <Button
            label={busy ? 'Reading your plate…' : 'Snap a meal'}
            icon={Camera}
            size="gym"
            disabled={busy}
            onPress={() => void scan('camera')}
          />
          <View className="flex-row gap-2">
            {(
              [
                ['Barcode', ScanBarcode, () => go('/(tabs)/snap/barcode')],
                ['Photo', ImageIcon, () => void scan('library')],
                ['Search', Search, () => setAdding(true)],
              ] as const
            ).map(([label, Icon, onPress]) => (
              <Pressable
                key={label}
                onPress={onPress}
                disabled={busy}
                className="flex-1 items-center rounded-btn bg-graphite-800 py-3 active:opacity-80"
              >
                <Icon size={22} color={c.text} />
                <Text className="mt-1 font-uiSemi text-[13px] text-bone">
                  {label}
                </Text>
              </Pressable>
            ))}
          </View>
          {favorites.length ? (
            <View>
              <Text className="mb-2 mt-2 font-uiMedium text-[12px] uppercase tracking-widest text-steel">
                Favourites
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {favorites.slice(0, 12).map((f) => (
                  <Pressable
                    key={f.name}
                    onPress={() => {
                      setItems((cur) => [...cur, { ...f }]);
                      setSource('manual');
                      setMessage('Added from favourites · adjust the grams');
                    }}
                    className="flex-row items-center rounded-full bg-graphite-800 px-3 py-2"
                  >
                    <Star size={12} color={c.warn} fill={c.warn} />
                    <Text className="ml-1.5 font-uiMedium text-[13px] text-bone">
                      {f.name}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : null}
        </View>
      ) : null}

      {lastRemoved ? (
        <Pressable
          onPress={() => useFood.getState().undoRemove()}
          accessibilityRole="button"
          className="mt-3 flex-row items-center justify-between rounded-card bg-graphite-800 px-4 py-3"
        >
          <Text className="font-ui text-[14px] text-bone">
            {lastRemoved.type.charAt(0).toUpperCase() +
              lastRemoved.type.slice(1)}{' '}
            deleted
          </Text>
          <View className="flex-row items-center">
            <Undo2 size={16} color={c.accent} />
            <Text className="ml-1.5 font-uiSemi text-[14px] text-molten">
              Undo
            </Text>
          </View>
        </Pressable>
      ) : null}

      {message === SCAN_ERROR.limit_reached && FLAGS.SUBSCRIPTIONS ? (
        <Pressable
          onPress={() => go('/(tabs)/you/paywall')}
          accessibilityRole="button"
          className="mt-3 rounded-card border border-molten/40 bg-graphite-900 p-4"
        >
          <Text className="font-ui text-[14px] leading-[20px] text-steel">
            You’ve used this week’s 3 free photo scans.
          </Text>
          <Text className="mt-1 font-uiSemi text-[15px] text-molten">
            Go Pro for 30 scans a day →
          </Text>
        </Pressable>
      ) : message === SCAN_ERROR.needs_consent ? (
        <Pressable
          onPress={() => go('/(tabs)/you/ai')}
          accessibilityRole="button"
          className="mt-3 rounded-card bg-graphite-900 p-4"
        >
          <Text className="font-ui text-[14px] leading-[20px] text-steel">
            Photo scan uses AI coaching, which is off.
          </Text>
          <Text className="mt-1 font-uiSemi text-[15px] text-molten">
            Review and turn on AI coaching ›
          </Text>
        </Pressable>
      ) : message === SCAN_ERROR.signed_out ? (
        <Pressable
          onPress={() => go('/(auth)/sign-in?mode=signin')}
          accessibilityRole="button"
          className="mt-3 rounded-card bg-graphite-900 p-4"
        >
          <Text className="font-ui text-[14px] leading-[20px] text-steel">
            Photo scan needs an account. You can still add foods below.
          </Text>
          <Text className="mt-1 font-uiSemi text-[15px] text-molten">
            Log in ›
          </Text>
        </Pressable>
      ) : message ? (
        <Text className="mt-3 font-ui text-[13px] text-steel">{message}</Text>
      ) : null}

      {/* draft meal */}
      {photo && items.length > 0 ? (
        <Image
          source={{ uri: photo }}
          className="mt-4 h-40 w-full rounded-card"
          resizeMode="cover"
        />
      ) : null}
      {items.length > 0 ? (
        <View className="mt-4 gap-2">
          {items.map((item, index) => (
            <SwipeRow
              key={`${item.name}-${index}`}
              className="rounded-card"
              actions={editDelete(c, null, () =>
                setItems((cur) => cur.filter((_, i) => i !== index)),
              )}
            >
              <View className="flex-row items-center justify-between bg-graphite-900 px-4 py-3">
                <Pressable
                  onPress={() =>
                    useFood.getState().toggleFavorite(toFavorite(item))
                  }
                  accessibilityLabel={
                    isFav(item.name)
                      ? `Remove ${item.name} from favourites`
                      : `Add ${item.name} to favourites`
                  }
                  hitSlop={8}
                  className="mr-3"
                >
                  <Star
                    size={18}
                    color={isFav(item.name) ? c.warn : c.muted}
                    fill={isFav(item.name) ? c.warn : 'transparent'}
                  />
                </Pressable>
                <View className="flex-1 pr-2">
                  <Text className="font-uiSemi text-[15px] text-bone">
                    {item.name}
                  </Text>
                  <Text className="mt-0.5 font-ui text-[12px] text-steel">
                    {Math.round((item.protein * item.grams) / 100)} g protein ·{' '}
                    {Math.round((item.kcal * item.grams) / 100)} kcal
                  </Text>
                </View>
                <View className="flex-row items-center gap-3">
                  <Pressable onPress={() => setGrams(index, -10)} hitSlop={8}>
                    <Text className="font-display text-[22px] text-steel">
                      −
                    </Text>
                  </Pressable>
                  {gramsEdit?.i === index ? (
                    <TextInput
                      value={gramsEdit.v}
                      onChangeText={(v) =>
                        setGramsEdit({ i: index, v: v.replace(/[^0-9]/g, '') })
                      }
                      onBlur={() => {
                        const g = Number(gramsEdit.v);
                        if (g > 0)
                          setItems((cur) =>
                            cur.map((it, i) =>
                              i === index
                                ? { ...it, grams: Math.min(5000, g) }
                                : it,
                            ),
                          );
                        setGramsEdit(null);
                      }}
                      onSubmitEditing={() => {
                        const g = Number(gramsEdit.v);
                        if (g > 0)
                          setItems((cur) =>
                            cur.map((it, i) =>
                              i === index
                                ? { ...it, grams: Math.min(5000, g) }
                                : it,
                            ),
                          );
                        setGramsEdit(null);
                      }}
                      keyboardType="number-pad"
                      returnKeyType="done"
                      autoFocus
                      selectTextOnFocus
                      accessibilityLabel={`Grams of ${item.name}`}
                      className="min-w-[56px] rounded-md bg-graphite-800 px-2 text-right font-display text-[18px] text-bone"
                    />
                  ) : (
                    <Pressable
                      onPress={() =>
                        setGramsEdit({ i: index, v: String(item.grams) })
                      }
                      accessibilityLabel={`Type grams for ${item.name}`}
                    >
                      <Text
                        className="min-w-[56px] text-right font-display text-[18px] text-bone"
                        style={{ fontVariant: ['tabular-nums'] }}
                      >
                        {item.grams} g
                      </Text>
                    </Pressable>
                  )}
                  <Pressable onPress={() => setGrams(index, 10)} hitSlop={8}>
                    <Text className="font-display text-[22px] text-steel">
                      +
                    </Text>
                  </Pressable>
                </View>
              </View>
            </SwipeRow>
          ))}
          <Text className="font-ui text-[12px] text-steel">
            Tap the grams to type them · ★ saves a favourite · swipe left to
            remove.
          </Text>
          <View className="mt-1 flex-row flex-wrap gap-2">
            {MEAL_TYPES.map((t) => {
              const current =
                mealType ??
                (editingId
                  ? (meals.find((m) => m.id === editingId)?.type ?? null)
                  : mealTypeFor(new Date().getHours()));
              return (
                <Pressable
                  key={t}
                  onPress={() => setMealType(t)}
                  className={`rounded-full px-3.5 py-1.5 ${current === t ? 'bg-bone' : 'bg-graphite-800'}`}
                >
                  <Text
                    className={`font-uiSemi text-[13px] capitalize ${current === t ? 'text-graphite-950' : 'text-steel'}`}
                  >
                    {t}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Text className="mt-1 font-uiSemi text-[15px] text-bone">
            {draft.kcal} kcal · {draft.protein} g protein · {draft.carbs} g
            carbs · {draft.fat} g fat
          </Text>
        </View>
      ) : null}

      {/* add foods */}
      {adding || items.length > 0 ? (
        <View className="mt-4">
          <TextInput
            className="min-h-[48px] rounded-btn bg-graphite-900 px-4 font-ui text-[16px] text-bone"
            placeholder="Search any food or brand…"
            placeholderTextColor={c.muted}
            value={query}
            onChangeText={setQuery}
          />
          <View className="mt-2 flex-row flex-wrap gap-2">
            {favorites
              .filter(
                (f) =>
                  !query ||
                  f.name.toLowerCase().includes(query.trim().toLowerCase()),
              )
              .slice(0, 8)
              .map((f) => (
                <Pressable
                  key={`fav-${f.name}`}
                  onPress={() => {
                    setItems((cur) => [...cur, { ...f }]);
                    setQuery('');
                  }}
                  className="flex-row items-center rounded-full bg-graphite-800 px-3 py-2"
                >
                  <Star size={12} color={c.warn} fill={c.warn} />
                  <Text className="ml-1.5 font-uiMedium text-[13px] text-bone">
                    {f.name}
                  </Text>
                </Pressable>
              ))}
            {(query ? searchFoods(query) : FOODS.slice(0, 8)).map((f) => (
              <Pressable
                key={f.name}
                onPress={() => {
                  setItems((cur) => [...cur, fromFood(f)]);
                  setQuery('');
                }}
                className="rounded-full bg-graphite-800 px-3 py-2"
              >
                <Text className="font-uiMedium text-[13px] text-bone">
                  + {f.name}
                </Text>
              </Pressable>
            ))}
          </View>
          {debounced.length >= 3 ? (
            <Card className="mt-3 py-1">
              {online.isFetching ? (
                <Text className="py-3 font-ui text-[14px] text-steel">
                  Searching 3 million foods…
                </Text>
              ) : online.data?.length ? (
                online.data.map((f, i) => (
                  <Pressable
                    key={`${f.code ?? f.name}-${i}`}
                    onPress={() => {
                      setItems((cur) => [...cur, foodToItem(f)]);
                      setQuery('');
                    }}
                    className={`flex-row items-center py-3 ${i ? 'border-t border-graphite-700/60' : ''}`}
                  >
                    <View className="flex-1 pr-3">
                      <Text
                        className="font-uiMedium text-[15px] text-bone"
                        numberOfLines={1}
                      >
                        {f.name}
                      </Text>
                      <Text className="font-ui text-[12px] text-steel">
                        per 100 g · {f.kcal} kcal · {f.protein} g protein
                      </Text>
                    </View>
                    <Plus size={20} color={c.accent} />
                  </Pressable>
                ))
              ) : (
                <Text className="py-3 font-ui text-[14px] text-steel">
                  {online.isError
                    ? 'Couldn’t reach the food database.'
                    : 'No matches. Try another word or scan the barcode.'}
                </Text>
              )}
            </Card>
          ) : null}
        </View>
      ) : null}

      {items.length > 0 ? (
        <View className="mt-6 gap-2">
          <Button
            label={editingId ? 'Update meal' : 'Save meal'}
            onPress={save}
          />
          {editingId ? (
            <Button
              label="Delete meal"
              variant="secondary"
              icon={Trash2}
              onPress={() => {
                useFood.getState().removeMeal(editingId);
                reset();
                setMessage('');
              }}
            />
          ) : null}
          <Button
            label={editingId ? 'Cancel edit' : 'Discard'}
            variant="ghost"
            onPress={() => {
              reset();
              setMessage('');
            }}
          />
        </View>
      ) : null}

      {/* today's meals */}
      {meals.length > 0 ? (
        <>
          <SectionHeader title="Today’s meals" />
          <Card className="py-1">
            {meals.map((m, i) => {
              const t = sumMacros(m.items);
              const Icon = MEAL_ICON[m.type] ?? Utensils;
              return (
                <SwipeRow
                  key={m.id}
                  actions={editDelete(
                    c,
                    () => {
                      setEditingId(m.id);
                      setMealType(m.type);
                      setItems(m.items);
                      setSource(m.source);
                      setPhoto(undefined);
                      setAdding(false);
                      setMessage(
                        `Editing ${m.type} · change it, then tap Update meal`,
                      );
                    },
                    () => {
                      if (editingId === m.id) reset();
                      useFood.getState().removeMeal(m.id);
                    },
                  )}
                >
                  <View
                    className={`flex-row items-center bg-graphite-900 py-3 ${i ? 'border-t border-graphite-700/60' : ''}`}
                  >
                    <IconBadge Icon={Icon} color={c.warn} />
                    <View className="ml-3 flex-1">
                      <View className="flex-row justify-between">
                        <Text className="font-uiSemi text-[15px] capitalize text-bone">
                          {m.type}
                        </Text>
                        <Text className="font-uiSemi text-[15px] text-mint">
                          {t.protein} g protein
                        </Text>
                      </View>
                      <Text
                        className="mt-0.5 font-ui text-[13px] text-steel"
                        numberOfLines={1}
                      >
                        {t.kcal} kcal ·{' '}
                        {m.items.map((it) => it.name).join(', ')}
                      </Text>
                    </View>
                  </View>
                </SwipeRow>
              );
            })}
          </Card>
          <Text className="mt-2 font-ui text-[12px] text-steel">
            Swipe a meal left to edit or delete it. Every past day is in
            History.
          </Text>
        </>
      ) : (
        <Card className="mt-6">
          <View className="flex-row items-center">
            <IconBadge Icon={Utensils} color={c.warn} />
            <Text className="ml-3 flex-1 font-ui text-[14px] leading-[20px] text-steel">
              No meals yet today. Snap your plate and Forge estimates calories
              and protein in seconds.
            </Text>
          </View>
        </Card>
      )}
      {/* weight: the result of what you eat */}
      {weight ? (
        <>
          <SectionHeader title="Weight" />
          <Card className="mb-3">
            <Text
              className="font-display text-[32px] text-bone"
              style={{ fontVariant: ['tabular-nums'] }}
            >
              {weight.currentTrendKg.toFixed(1)} kg
            </Text>
            <Text className="font-ui text-[13px] text-steel">
              Trend weight{'  '}
              <Text className={goodWeight ? 'text-mint' : 'text-gold'}>
                {weight.weeklyChangeKg > 0 ? '+' : ''}
                {weight.weeklyChangeKg.toFixed(2)} kg / week
              </Text>
            </Text>
            <View className="mt-4">
              <LineChart
                series={[
                  {
                    values: d42.map((d) => d.weightKg),
                    color: c.muted,
                    dots: true,
                  },
                  { values: trend, color: c.accent, area: true },
                ]}
                labels={
                  d42.length
                    ? [shortDate(d42[0]!.date), shortDate(d42.at(-1)!.date)]
                    : undefined
                }
                unit=" kg"
              />
            </View>
          </Card>
        </>
      ) : null}
      {snapshot.provider !== 'demo' ? (
        <View className="mb-6">
          <CheckinCard days={snapshot.days} />
        </View>
      ) : null}
    </Screen>
  );
}
