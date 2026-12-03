import { Platform } from 'react-native';

/**
 * Launch switches.
 * SUBSCRIPTIONS: Forge Pro is on sale.
 * - Web: Stripe Payment Links.
 * - iOS/Android: App Store / Google Play in-app purchases through
 *   RevenueCat. Only on when the build has the RevenueCat public key
 *   (EXPO_PUBLIC_RC_IOS_KEY / EXPO_PUBLIC_RC_ANDROID_KEY in EAS), so a build
 *   without it stays on the free launch rules.
 */
const rcKey = Platform.select({
  ios: process.env.EXPO_PUBLIC_RC_IOS_KEY,
  android: process.env.EXPO_PUBLIC_RC_ANDROID_KEY,
  default: undefined,
});

export const FLAGS = {
  // EXPO_PUBLIC_STORE_SHOTS=1: build that looks like the free app (no
  // paywall), only used to make App Store screenshots.
  SUBSCRIPTIONS:
    process.env.EXPO_PUBLIC_STORE_SHOTS !== '1' &&
    (Platform.OS === 'web' || Boolean(rcKey)),
} as const;

export const RC_KEY = rcKey;
