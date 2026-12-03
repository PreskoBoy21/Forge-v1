import { useEffect, useState, type ReactNode } from 'react';
import { Animated, PanResponder, Pressable, Text, View } from 'react-native';

import { Pencil, Trash2, type LucideIcon } from '@/components/icons';
import type { Colors } from '@/theme/theme';

export type SwipeAction = {
  label: string;
  Icon: LucideIcon;
  color: string;
  onPress: () => void;
};

const ACTION_W = 76;

type Ctl = {
  x: Animated.Value;
  state: { open: boolean; width: number };
  pan: ReturnType<typeof PanResponder.create>;
  close: () => void;
  setWidth: (w: number) => void;
};

// Only one row stays open at a time, like iOS lists.
const registry: { open: Ctl | null } = { open: null };

function createCtl(width: number): Ctl {
  const x = new Animated.Value(0);
  const state = { open: false, width };
  const ctl = {} as Ctl;
  const snap = (to: number) => {
    state.open = to !== 0;
    if (state.open) {
      if (registry.open && registry.open !== ctl) registry.open.close();
      registry.open = ctl;
    } else if (registry.open === ctl) registry.open = null;
    Animated.spring(x, {
      toValue: to,
      useNativeDriver: false,
      bounciness: 0,
      speed: 18,
    }).start();
  };
  const pan = PanResponder.create({
    // Claim only clear horizontal swipes, so vertical scrolling still works.
    onMoveShouldSetPanResponder: (_, g) =>
      Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
    onPanResponderTerminationRequest: () => false,
    onPanResponderMove: (_, g) => {
      const base = state.open ? -state.width : 0;
      x.setValue(Math.max(-state.width - 24, Math.min(0, base + g.dx)));
    },
    onPanResponderRelease: (_, g) => {
      const end = (state.open ? -state.width : 0) + g.dx;
      snap(end < -state.width / 2 || g.vx < -0.4 ? -state.width : 0);
    },
    onPanResponderTerminate: () => snap(state.open ? -state.width : 0),
  });
  Object.assign(ctl, {
    x,
    state,
    pan,
    close: () => snap(0),
    setWidth: (w: number) => {
      state.width = w;
    },
  });
  return ctl;
}

/**
 * iOS-style row: swipe left to reveal actions (e.g. Edit / Delete).
 * Built on PanResponder, so it needs no extra native module and works on web.
 */
export function SwipeRow({
  children,
  actions,
  className = '',
}: {
  children: ReactNode;
  actions: SwipeAction[];
  className?: string;
}) {
  const width = actions.length * ACTION_W;
  const [ctl] = useState(() => createCtl(width));
  useEffect(() => {
    ctl.setWidth(width);
  }, [ctl, width]);
  useEffect(
    () => () => {
      if (registry.open === ctl) registry.open = null;
    },
    [ctl],
  );

  return (
    <View className={`overflow-hidden ${className}`}>
      <View
        className="absolute bottom-0 right-0 top-0 flex-row"
        style={{ width }}
      >
        {actions.map((a) => (
          <Pressable
            key={a.label}
            accessibilityRole="button"
            accessibilityLabel={a.label}
            onPress={() => {
              ctl.close();
              a.onPress();
            }}
            className="items-center justify-center"
            style={{ width: ACTION_W, backgroundColor: a.color }}
          >
            <a.Icon size={20} color="#FFFFFF" />
            <Text className="mt-1 font-uiSemi text-[12px] text-white">
              {a.label}
            </Text>
          </Pressable>
        ))}
      </View>
      <Animated.View
        {...ctl.pan.panHandlers}
        style={{ transform: [{ translateX: ctl.x }] }}
      >
        <Pressable onPress={() => ctl.state.open && ctl.close()}>
          {children}
        </Pressable>
      </Animated.View>
    </View>
  );
}

/** The standard Edit + Delete pair. Pass null as onEdit for Delete only. */
export function editDelete(
  c: Colors,
  onEdit: (() => void) | null,
  onDelete: () => void,
) {
  const list: SwipeAction[] = [];
  if (onEdit)
    list.push({
      label: 'Edit',
      Icon: Pencil,
      color: '#5C5C5C',
      onPress: onEdit,
    });
  list.push({ label: 'Delete', Icon: Trash2, color: c.bad, onPress: onDelete });
  return list;
}
