import { Stack } from 'expo-router';

import { useStackHeader } from '@/theme/navigation';

export default function YouLayout() {
  const header = useStackHeader();
  return (
    <Stack screenOptions={header}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="verdict" options={{ headerShown: false }} />
      <Stack.Screen name="card" options={{ headerShown: false }} />
      <Stack.Screen name="crew" options={{ headerShown: false }} />
      <Stack.Screen name="paywall" options={{ title: 'Forge Pro' }} />
      <Stack.Screen name="ai" options={{ title: 'AI coaching' }} />
      <Stack.Screen name="feedback" options={{ title: 'Feedback' }} />
      <Stack.Screen name="coach" options={{ title: 'Coach' }} />
      <Stack.Screen name="history" options={{ headerShown: false }} />
    </Stack>
  );
}
