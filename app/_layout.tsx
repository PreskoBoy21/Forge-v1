import {
  Archivo_700Bold,
  Archivo_800ExtraBold,
} from '@expo-google-fonts/archivo';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { AppState, View } from 'react-native';
import 'react-native-reanimated';

import '../global.css';

import { useSession, useSessionListener } from '@/features/auth/session';
import { useHealth } from '@/features/health/store';
import { initPurchases, refreshPro } from '@/features/paywall/purchases';
import { syncMeals } from '@/features/food/store';
import { pullSettings } from '@/features/settings/sync';
import { syncWorkouts } from '@/features/train/store';
import { setScreen, startTelemetry } from '@/lib/telemetry';
import { PALETTE, THEME_VARS, useScheme } from '@/theme/theme';

export { ErrorBoundary } from '@/components/ErrorBoundary';

SplashScreen.preventAutoHideAsync();

/** Two-way sync of workouts, meals and settings (safe to call often). */
function syncAll() {
  void pullSettings().catch(() => undefined);
  void syncWorkouts().catch(() => undefined);
  void syncMeals().catch(() => undefined);
}

export default function RootLayout() {
  useSessionListener();
  const pathname = usePathname();
  useEffect(() => startTelemetry(), []);
  useEffect(() => setScreen(pathname), [pathname]);
  const userId = useSession((s) => s.session?.user.id ?? null);
  useEffect(() => {
    void initPurchases(userId);
    if (userId) syncAll();
  }, [userId]);
  const scheme = useScheme();
  // Re-read Apple Health / Health Connect on launch and when the app returns.
  useEffect(() => {
    const refresh = () => {
      void useHealth.getState().refresh();
      void refreshPro();
      if (useSession.getState().session) syncAll();
    };
    if (useHealth.persist.hasHydrated()) refresh();
    const unsub = useHealth.persist.onFinishHydration(refresh);
    let last = Date.now();
    const sub = AppState.addEventListener('change', (st) => {
      if (st === 'active' && Date.now() - last > 10 * 60_000) {
        last = Date.now();
        refresh();
      }
    });
    return () => {
      unsub();
      sub.remove();
    };
  }, []);
  const [queryClient] = useState(() => new QueryClient());
  const [loaded, error] = useFonts({
    Archivo_700Bold,
    Archivo_800ExtraBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <View className="flex-1 bg-graphite-950" style={THEME_VARS[scheme]}>
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: PALETTE[scheme].bg },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(onboarding)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="preview" />
          <Stack.Screen name="sources" options={{ presentation: 'modal' }} />
        </Stack>
      </View>
    </QueryClientProvider>
  );
}
