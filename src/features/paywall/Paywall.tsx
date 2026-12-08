import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { useCoachName } from '@/features/onboarding/draft-store';
import { LINKS } from '@/lib/links';
import { track } from '@/lib/telemetry';

import { money, yearlyDeal } from './pricing';
import type { PurchasesPackage } from './purchases';
import { buy, restore, usePro } from './purchases';
import { FREE_NO, FREE_YES, Line, PRO_PERKS, WebPaywall } from './WebPaywall';

/** Shared paywall body (onboarding, You tab, locked screens). */
export function Paywall({ onDone }: { onDone: () => void }) {
  if (Platform.OS === 'web') return <WebPaywall onDone={onDone} />;
  return <NativePaywall onDone={onDone} />;
}

const store = Platform.OS === 'ios' ? 'App Store' : 'Google Play';

function NativePaywall({ onDone }: { onDone: () => void }) {
  const { offering, available, isPro } = usePro();
  const coach = useCoachName();
  const pkgs = offering?.availablePackages ?? [];
  const annual = pkgs.find((p) => p.packageType === 'ANNUAL');
  const monthly = pkgs.find((p) => p.packageType === 'MONTHLY');
  const deal = yearlyDeal(annual, monthly);
  // Yearly first and picked by default; the monthly plan is one tap away.
  const ordered = [
    annual,
    monthly,
    ...pkgs.filter((p) => p !== annual && p !== monthly),
  ].filter((p): p is PurchasesPackage => Boolean(p));
  const [picked, setPicked] = useState<PurchasesPackage | undefined>(
    annual ?? pkgs[0],
  );
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const pkg = picked ?? annual ?? pkgs[0];
  const trial =
    pkg?.product.introPrice?.price === 0 ? pkg.product.introPrice : null;

  const purchase = async () => {
    if (!pkg) return;
    track('screen', { path: `checkout_${pkg.packageType.toLowerCase()}` });
    setBusy(true);
    setMsg('');
    const r = await buy(pkg);
    setBusy(false);
    if (r === 'done') onDone();
    else if (r === 'error') setMsg('Purchase didn’t go through. Try again.');
  };

  if (isPro) {
    return (
      <View className="mt-6 gap-4">
        <Text className="font-uiSemi text-[17px] text-mint">
          You’re Pro. 🔥
        </Text>
        <Button label="Continue" onPress={onDone} />
      </View>
    );
  }

  return (
    <View className="mt-5">
      {/* PRO */}
      <View className="rounded-card border-2 border-molten bg-graphite-900 p-5">
        <View className="flex-row items-center justify-between">
          <Text className="font-display text-[26px] uppercase text-bone">
            Forge <Text className="text-molten">Pro</Text>
          </Text>
          <View className="rounded-full bg-molten px-3 py-1">
            <Text className="font-uiSemi text-[12px]" style={{ color: '#000' }}>
              RECOMMENDED
            </Text>
          </View>
        </View>
        <Text className="mt-2 font-ui text-[15px] leading-[21px] text-steel">
          {coach} coaches you every day: what to eat, when to train and why.
        </Text>

        <View className="mt-4">
          {PRO_PERKS.map((p) => (
            <Line key={p} ok text={p} />
          ))}
          {FREE_YES.slice(0, 2).map((p) => (
            <Line key={p} ok text={p} />
          ))}
        </View>

        {available ? (
          <View className="mt-5 gap-3">
            {ordered.map((p) => {
              const on = pkg?.identifier === p.identifier;
              const yearly = p.packageType === 'ANNUAL';
              const intro = p.product.introPrice;
              return (
                <Pressable
                  key={p.identifier}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  onPress={() => setPicked(p)}
                  className={`rounded-card border-2 p-4 ${on ? 'border-molten bg-graphite-800' : 'border-graphite-700 bg-graphite-900'}`}
                >
                  {yearly && deal && deal.savePct > 0 ? (
                    <View className="absolute -top-3 right-4 rounded-full bg-mint px-2.5 py-0.5">
                      <Text
                        className="font-uiSemi text-[11px]"
                        style={{ color: '#000' }}
                      >
                        SAVE {deal.savePct}%
                      </Text>
                    </View>
                  ) : null}
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <View
                        className={`h-5 w-5 items-center justify-center rounded-full border-2 ${on ? 'border-molten' : 'border-steel'}`}
                      >
                        {on ? (
                          <View className="h-2.5 w-2.5 rounded-full bg-molten" />
                        ) : null}
                      </View>
                      <Text className="ml-3 font-uiSemi text-[16px] text-bone">
                        {yearly
                          ? 'Yearly'
                          : p.packageType === 'MONTHLY'
                            ? 'Monthly'
                            : p.product.title}
                      </Text>
                    </View>
                    <Text className="font-uiSemi text-[16px] text-bone">
                      {yearly
                        ? `${p.product.priceString} / year`
                        : p.packageType === 'MONTHLY'
                          ? `${p.product.priceString} / mo`
                          : p.product.priceString}
                    </Text>
                  </View>
                  {yearly ? (
                    <Text className="ml-8 mt-1 font-ui text-[13px] text-steel">
                      {deal?.fullYear ? (
                        <Text style={{ textDecorationLine: 'line-through' }}>
                          {deal.fullYear}
                        </Text>
                      ) : null}
                      {deal?.fullYear ? '  ' : ''}
                      {deal
                        ? `only ${deal.perMonth} / month`
                        : 'billed once a year'}
                    </Text>
                  ) : (
                    <Text className="ml-8 mt-1 font-ui text-[13px] text-steel">
                      Billed monthly
                    </Text>
                  )}
                  {intro && intro.price === 0 ? (
                    <Text className="ml-8 mt-1 font-ui text-[13px] text-mint">
                      {intro.periodNumberOfUnits}-
                      {intro.periodUnit.toLowerCase()} free trial
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
            <View className="mt-1">
              <Button
                label={
                  busy
                    ? 'One sec…'
                    : trial
                      ? 'Start free trial'
                      : 'Unlock Forge Pro'
                }
                size="gym"
                disabled={busy || !pkg}
                onPress={() => void purchase()}
              />
            </View>
            <Text className="text-center font-uiMedium text-[13px] text-mint">
              Cancel any time in your {store} settings
            </Text>
          </View>
        ) : (
          <Text className="mt-5 font-ui text-[14px] text-steel">
            Forge Pro can’t be loaded right now. Check your connection and try
            again. Everything on the free plan keeps working.
          </Text>
        )}
      </View>

      {/* FREE */}
      <View className="mt-4 rounded-card border border-graphite-700 bg-graphite-900 p-5">
        <View className="flex-row items-end justify-between">
          <Text className="font-display text-[22px] uppercase text-bone">
            Free
          </Text>
          <Text className="font-display text-[22px] text-steel">
            {money(0, annual?.product.currencyCode ?? 'EUR').replace(
              /[.,]00$/,
              '',
            )}
          </Text>
        </View>
        <View className="mt-3">
          {FREE_YES.map((p) => (
            <Line key={p} ok text={p} />
          ))}
          {FREE_NO.map((p) => (
            <Line key={p} ok={false} text={p} />
          ))}
        </View>
        <View className="mt-4">
          <Button
            label="Continue with Free"
            variant="secondary"
            onPress={onDone}
          />
        </View>
      </View>

      {msg ? (
        <Text className="mt-4 text-center font-ui text-[14px] text-rose">
          {msg}
        </Text>
      ) : null}
      <Text className="mt-4 font-ui text-[12px] leading-[17px] text-steel">
        Payment is charged to your{' '}
        {Platform.OS === 'ios' ? 'Apple ID' : 'Google Play'} account. The
        subscription renews automatically at the same price unless you cancel at
        least 24 hours before the period ends. Manage or cancel it any time in
        your {store} account settings.
      </Text>
      <View className="mt-3 flex-row justify-center gap-5">
        <Pressable
          onPress={() =>
            void restore().then((ok) =>
              ok ? onDone() : setMsg('No Forge Pro purchase found.'),
            )
          }
        >
          <Text className="font-uiMedium text-[13px] text-steel">
            Restore purchases
          </Text>
        </Pressable>
        <Pressable
          onPress={() => void WebBrowser.openBrowserAsync(LINKS.terms)}
        >
          <Text className="font-uiMedium text-[13px] text-steel">Terms</Text>
        </Pressable>
        <Pressable
          onPress={() => void WebBrowser.openBrowserAsync(LINKS.privacy)}
        >
          <Text className="font-uiMedium text-[13px] text-steel">Privacy</Text>
        </Pressable>
      </View>
    </View>
  );
}
