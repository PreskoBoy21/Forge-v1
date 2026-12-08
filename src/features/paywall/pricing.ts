import type { PurchasesPackage } from './purchases';

/** Price in the store's own currency, e.g. "€59.88". */
export function money(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}

/**
 * Real numbers for the yearly plan, from the store prices only:
 * what it costs per month, what 12 months of monthly would cost, and the
 * saving, rounded to whole numbers (€29.99 vs 12 × €4.99 → €2.50 / mo,
 * save 50%), the same figures the web paywall shows.
 */
export function yearlyDeal(
  annual?: PurchasesPackage,
  monthly?: PurchasesPackage,
) {
  if (!annual) return null;
  const { price, currencyCode } = annual.product;
  const perMonth = money(Math.round((price / 12) * 100) / 100, currencyCode);
  if (!monthly || monthly.product.currencyCode !== currencyCode)
    return { perMonth, fullYear: null, savePct: 0 };
  const full = monthly.product.price * 12;
  const savePct = full > price ? Math.round((1 - price / full) * 100) : 0;
  return {
    perMonth,
    fullYear: savePct > 0 ? money(full, currencyCode) : null,
    savePct,
  };
}
