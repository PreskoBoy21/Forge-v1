import { FLAGS } from './flags';

/**
 * Forge Pro on the web: Stripe Payment Links (no card data ever touches the
 * app). Fill these in from the Stripe dashboard. Empty = paywall shows
 * "coming soon" instead of buy buttons.
 * Payment Links must redirect to `<web app>/you?pro=1` after payment.
 */
export const BILLING = {
  monthly: 'https://buy.stripe.com/28E14n37J6f78BH6TAfAc00', // €4.99 / month
  yearly: 'https://buy.stripe.com/7sYcN55fReLD19fcdUfAc01', // €29.99 / year
  portal: 'https://billing.stripe.com/p/login/28E14n37J6f78BH6TAfAc00', // manage / cancel
  prices: { monthly: '€4.99', yearly: '€29.99', yearlyPerMonth: '€2.50' },
};

export const billingReady = () => Boolean(BILLING.monthly && BILLING.yearly);

/** Payment Link with the Forge user attached, so the webhook can find them. */
export function checkoutUrl(
  link: string,
  userId: string,
  email?: string | null,
) {
  const q = new URLSearchParams({ client_reference_id: userId });
  if (email) q.set('prefilled_email', email);
  return `${link}?${q.toString()}`;
}

/**
 * Headers the AI functions use to pick the plan rules. `x-forge-paid: 1`
 * means this build sells Pro (web, or an app build with in-app purchases),
 * so the free/Pro limits apply. Older app builds don't send it and keep the
 * launch rules.
 */
export const platformHeader = (os: string): Record<string, string> => {
  return FLAGS.SUBSCRIPTIONS
    ? { 'x-forge-platform': os, 'x-forge-paid': '1' }
    : { 'x-forge-platform': os };
};
