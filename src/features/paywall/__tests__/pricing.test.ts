import assert from 'node:assert/strict';
import { test } from 'node:test';

import { yearlyDeal } from '../pricing.ts';

const pkg = (type: string, price: number, currencyCode = 'EUR') =>
  ({
    identifier: type,
    packageType: type,
    product: { title: type, priceString: `€${price}`, price, currencyCode },
  }) as never;

test('yearly deal matches the web paywall figures', () => {
  const d = yearlyDeal(pkg('ANNUAL', 29.99), pkg('MONTHLY', 4.99))!;
  assert.equal(d.savePct, 50);
  assert.match(d.perMonth, /2[.,]50/);
  assert.match(d.fullYear!, /59[.,]88/);
});

test('no saving claimed without a monthly price to compare', () => {
  const d = yearlyDeal(pkg('ANNUAL', 29.99), undefined)!;
  assert.equal(d.savePct, 0);
  assert.equal(d.fullYear, null);
});

test('no saving claimed when currencies differ or yearly is not cheaper', () => {
  assert.equal(
    yearlyDeal(pkg('ANNUAL', 29.99), pkg('MONTHLY', 4.99, 'USD'))!.savePct,
    0,
  );
  assert.equal(yearlyDeal(pkg('ANNUAL', 70), pkg('MONTHLY', 4.99))!.savePct, 0);
});
