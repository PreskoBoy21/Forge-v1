import { Platform } from 'react-native';
import type {
  CustomerInfo,
  PurchasesPackage as RCPackage,
} from 'react-native-purchases';
import { create } from 'zustand';

import { billingReady } from '@/lib/billing';
import { FLAGS, RC_KEY } from '@/lib/flags';
import { supabase } from '@/lib/supabase';

/**
 * Forge Pro status.
 * - Web: Stripe (Payment Links + stripe-webhook) sets profiles.is_pro.
 * - iOS/Android: App Store / Google Play subscriptions through RevenueCat.
 *   The RevenueCat user id is the Supabase user id, so the
 *   revenuecat-webhook function can set profiles.is_pro for the AI limits.
 * Pro = an active "pro" entitlement on this phone OR is_pro on the profile.
 */
export const ENTITLEMENT = 'pro';

export type PurchasesPackage = Pick<RCPackage, 'identifier' | 'packageType'> & {
  product: Pick<
    RCPackage['product'],
    'title' | 'priceString' | 'price' | 'currencyCode'
  > & {
    pricePerMonthString?: string | null;
    introPrice?: {
      price: number;
      priceString: string;
      periodNumberOfUnits: number;
      periodUnit: string;
    } | null;
  };
};

type ProState = {
  ready: boolean;
  available: boolean;
  isPro: boolean;
  offering: { availablePackages: PurchasesPackage[] } | null;
};

export const usePro = create<ProState>(() => ({
  ready: Platform.OS === 'web',
  available: Platform.OS === 'web' && billingReady(),
  isPro: false,
  offering: null,
}));

type RC = typeof import('react-native-purchases').default;

function sdk(): RC | null {
  if (Platform.OS === 'web' || !RC_KEY) return null;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('react-native-purchases').default as RC;
  } catch {
    return null;
  }
}

let currentUser: string | null = null;
let storePro = false;
let profilePro = false;
const publish = () => usePro.setState({ isPro: storePro || profilePro });

const applyInfo = (info: CustomerInfo) => {
  storePro = Boolean(info.entitlements.active[ENTITLEMENT]);
  publish();
};

/** Re-read is_pro from the profile (web, and native after the webhook). */
export async function refreshPro(): Promise<boolean> {
  if (!supabase || !currentUser) {
    profilePro = false;
    publish();
    return storePro;
  }
  const { data } = await supabase
    .from('profiles')
    .select('is_pro')
    .eq('id', currentUser)
    .maybeSingle();
  profilePro = Boolean(data?.is_pro);
  publish();
  return storePro || profilePro;
}

let configured = false;

async function initNative(userId: string | null) {
  const rc = sdk();
  if (!rc) {
    usePro.setState({ ready: true, available: false });
    return;
  }
  try {
    if (!configured) {
      rc.configure({ apiKey: RC_KEY!, appUserID: userId ?? undefined });
      rc.addCustomerInfoUpdateListener(applyInfo);
      configured = true;
    } else if (userId) {
      const { customerInfo } = await rc.logIn(userId);
      applyInfo(customerInfo);
    } else {
      await rc.logOut().catch(() => undefined);
      storePro = false;
      publish();
    }
    applyInfo(await rc.getCustomerInfo());
    const offerings = await rc.getOfferings();
    usePro.setState({
      ready: true,
      available: Boolean(offerings.current?.availablePackages.length),
      offering: offerings.current ?? null,
    });
  } catch {
    usePro.setState({ ready: true, available: false });
  }
}

/** Call with the Supabase user id (or null when signed out). */
export async function initPurchases(userId: string | null) {
  currentUser = userId;
  if (Platform.OS !== 'web') {
    await initNative(userId);
    await refreshPro();
    return;
  }
  usePro.setState({ ready: true, available: billingReady() });
  const isPro = await refreshPro();
  // Just back from Stripe (…/you?pro=1): the webhook may take a few seconds.
  if (
    !isPro &&
    userId &&
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('pro') === '1'
  ) {
    for (let i = 0; i < 10 && !(await refreshPro()); i++)
      await new Promise((r) => setTimeout(r, 2000));
  }
}

export async function buy(
  pkg: PurchasesPackage,
): Promise<'done' | 'cancelled' | 'error'> {
  const rc = sdk();
  if (!rc) return 'error';
  try {
    const { customerInfo } = await rc.purchasePackage(pkg as RCPackage);
    applyInfo(customerInfo);
    // The webhook marks the profile Pro for the AI limits; check again soon.
    setTimeout(() => void refreshPro(), 5000);
    return 'done';
  } catch (e) {
    return (e as { userCancelled?: boolean }).userCancelled
      ? 'cancelled'
      : 'error';
  }
}

export async function restore(): Promise<boolean> {
  const rc = sdk();
  if (!rc) return refreshPro();
  try {
    applyInfo(await rc.restorePurchases());
  } catch {
    // fall through to the profile check
  }
  return refreshPro();
}

/** Where people manage or cancel their subscription. */
export const MANAGE_URL = Platform.select({
  ios: 'https://apps.apple.com/account/subscriptions',
  android: 'https://play.google.com/store/account/subscriptions',
  default: undefined,
});

/** Free plan: the AI coach, Weekly Verdict and graphs are Pro. */
export const useProLocked = () => {
  const isPro = usePro((s) => s.isPro);
  return FLAGS.SUBSCRIPTIONS && !isPro;
};
