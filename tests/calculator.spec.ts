import { test, expect, type Page } from '@playwright/test';
import { getDict } from '../src/content';
import { BUSINESS_LABELS, PRODUCT_IDS, PRODUCT_NAMES, RECOMMENDED } from '../src/content/products';
import { productPath } from '../src/lib/routes';

// The calculator (business → products → details → request) replaced the PRD §7.6 lead block (PRD §13 scenario 8).
const ru = getDict('ru');
const en = getDict('en');
const dataLayer = (page: Page) => page.evaluate(() => (window.dataLayer ?? []) as Record<string, unknown>[]);
const calcOf = (page: Page) => page.locator('.calc').first();
const next = (page: Page, label: string) => calcOf(page).getByRole('button', { name: new RegExp(`^${label}`) });

test.beforeEach(async ({ context }) => {
  await context.route(/https:\/\/t\.me\/.*/, (r) => r.fulfill({ status: 200, body: 'telegram' }));
});

test('full flow: business → products → details → request, sent through /api/lead', async ({ page }) => {
  let body: Record<string, unknown> | null = null;
  await page.route(/\/api\/lead\/$/, async (r) => {
    body = r.request().postDataJSON() as Record<string, unknown>;
    await r.fulfill({ status: 200, json: { ok: true } });
  });
  await page.goto('/ru/build/');
  const C = ru.calc;
  const calc = calcOf(page);

  // step 1: a business is required
  await next(page, C.next).click();
  await expect(calc.locator('.calc-error')).toHaveText(C.needBusiness);
  await calc.locator('label.calc-tile', { hasText: BUSINESS_LABELS.ru.cryptoWallet }).click();
  await expect(calc.getByRole('radio', { name: BUSINESS_LABELS.ru.cryptoWallet })).toBeChecked();
  await next(page, C.next).click();

  // step 2: the products recommended for the business are ticked; the heading gets focus
  await expect(calc).toHaveAttribute('data-step', '2');
  await expect(calc.getByRole('heading', { level: 3 })).toBeFocused();
  for (const id of PRODUCT_IDS)
    await expect(calc.getByRole('checkbox', { name: new RegExp(PRODUCT_NAMES[id].replace(/[/]/g, '\\/')) })).toBeChecked({
      checked: RECOMMENDED.cryptoWallet.includes(id),
    });
  await calc.locator('label.calc-row', { hasText: PRODUCT_NAMES.aml }).click();
  await expect(next(page, C.next)).toHaveText(`${C.next} (4)`);
  await next(page, C.next).click();

  // step 3: options per selected product
  await expect(calc).toHaveAttribute('data-step', '3');
  await expect(calc.locator('.calc-prod')).toHaveCount(4);
  const cards = calc.locator('.calc-prod', { hasText: PRODUCT_NAMES.cards });
  await cards.locator('label.calc-chip', { hasText: 'Виртуальные' }).click();
  await cards.locator('label.calc-chip', { hasText: 'Без Setup Fee' }).click();
  await next(page, C.next).click();

  // step 4: summary, contact required
  await expect(calc).toHaveAttribute('data-step', '4');
  await expect(calc.locator('.calc-summary')).toContainText(`${PRODUCT_NAMES.cards} · Виртуальные, Без Setup Fee`);
  await calc.getByRole('button', { name: C.send }).click();
  await expect(calc.locator('.calc-error')).toHaveText(C.contactReq);
  const contact = calc.getByLabel(C.contact);
  await expect(contact).toBeFocused();
  await expect(contact).toHaveAttribute('aria-invalid', 'true');
  await calc.getByLabel(C.project).fill('walt.com');
  await calc.getByLabel(C.volume).selectOption({ index: 5 }); // option 0 = "Выберите", index 5 = VOLUMES[4]
  await contact.fill('@durov');
  await calc.getByLabel(C.comment).fill('Нужны BIN ЕС');
  await calc.getByRole('button', { name: C.send }).click();

  await expect(calc.getByRole('heading', { name: C.sentH })).toBeVisible();
  await expect(calc.getByRole('heading', { name: C.sentH })).toBeFocused();
  expect(body).toMatchObject({ lang: 'ru', page: '/ru/build/', business: 'cryptoWallet', project: 'walt.com', volume: 4, contact: '@durov', comment: 'Нужны BIN ЕС', website: '' });
  const products = (body as unknown as { products: { id: string; options: Record<string, string[]> }[] }).products;
  expect(products.map((p) => p.id)).toEqual(['cards', 'qr', 'payouts', 'aml']);
  expect(products[0]!.options).toEqual({ type: ['virtual'], fee: ['without'] });

  const events = await dataLayer(page);
  expect(events.some((e) => e.event === 'calc_business' && e.business === 'cryptoWallet')).toBe(true);
  expect(events.filter((e) => e.event === 'calc_step').map((e) => e.step)).toEqual([2, 3, 4]);
  expect(events.some((e) => e.event === 'calc_submit' && e.status === 'sent' && e.products === 'cards,qr,payouts,aml')).toBe(true);
  expect(JSON.stringify(events)).not.toContain('durov'); // no personal data in analytics

  // start over
  await calc.getByRole('button', { name: C.again }).click();
  await expect(calc).toHaveAttribute('data-step', '1');
  await expect(calc.getByRole('radio', { checked: true })).toHaveCount(0);
});

test('without the bot configured the request is handed over to Telegram', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium-only in Playwright');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  // scripts/serve.ts runs src/server/lead.ts without TG_* settings → 503 → fallback
  await page.goto('/cards/');
  const C = en.calc;
  const calc = calcOf(page);
  await calc.locator('label.calc-tile', { hasText: BUSINESS_LABELS.en.cardProvider }).click();
  await next(page, C.next).click();
  await next(page, C.next).click();
  await next(page, C.next).click();
  await calc.getByLabel(C.contact).fill('name@company.com');
  await calc.getByRole('button', { name: C.send }).click();

  await expect(calc.getByRole('heading', { name: C.manualH })).toBeVisible();
  const ta = calc.locator('textarea');
  await expect(ta).toHaveValue(/Business: Card provider/);
  await expect(ta).toHaveValue(/• Card Issuing API\n/);
  await expect(ta).toHaveValue(/Contact: name@company\.com/);
  await calc.getByRole('button', { name: C.copy }).click();
  await expect(calc.getByRole('status').last()).toHaveText(`${C.copied} ✓`);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await ta.inputValue());
  const open = calc.getByRole('link', { name: C.open });
  await expect(open).toHaveAttribute('href', 'https://t.me/fintechprovider');
  await expect(open).toHaveAttribute('target', '_blank');
  await expect(open).toHaveAttribute('rel', /noopener/);
  expect((await dataLayer(page)).some((e) => e.event === 'calc_submit' && e.status === 'manual')).toBe(true);

  // back to the form with the values kept
  await calc.getByRole('button', { name: C.edit }).click();
  await expect(calc.getByLabel(C.contact)).toHaveValue('name@company.com');
});

test('copy fallback selects the request text and explains', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('denied')) }, configurable: true });
    document.execCommand = () => false;
  });
  await page.route(/\/api\/lead\/$/, (r) => r.fulfill({ status: 503, json: { ok: false } }));
  await page.goto('/build/?business=vpn');
  const C = en.calc;
  const calc = calcOf(page);
  await next(page, C.next).click();
  await next(page, C.next).click();
  await calc.getByLabel(C.contact).fill('@vpn_team');
  await calc.getByRole('button', { name: C.send }).click();
  await calc.getByRole('button', { name: C.copy }).click();
  await expect(calc.getByRole('status').last()).toHaveText(C.copyFail);
  const ta = calc.locator('textarea');
  const sel = await ta.evaluate((t: HTMLTextAreaElement) => [t.selectionStart, t.selectionEnd, t.value.length]);
  expect(sel[0]).toBe(0);
  expect(sel[1]).toBe(sel[2]);
  await expect(ta).toBeFocused();
});

// a product without a page (AML API) links to the calculator with itself in the query instead
test('a product page ticks its own product', async ({ page }) => {
  for (const id of PRODUCT_IDS) {
    await page.goto(productPath('ru', id));
    const calc = calcOf(page);
    await calc.locator('label.calc-tile', { hasText: BUSINESS_LABELS.ru.other }).click();
    await next(page, ru.calc.next).click();
    await expect(calc.locator('.calc-row.is-on'), id).toHaveCount(1);
    await expect(calc.locator('.calc-row.is-on'), id).toContainText(PRODUCT_NAMES[id]);
  }
});

test('/build/ query preselects the business and a product', async ({ page }) => {
  await page.goto('/build/?business=vpn&product=aml');
  const calc = calcOf(page);
  await expect(calc).toHaveAttribute('data-step', '2');
  await expect(calc.locator('.calc-row.is-on')).toHaveCount(3);
  for (const id of ['cards', 'aml', 'whitelabel'] as const) await expect(calc.locator('.calc-row.is-on', { hasText: PRODUCT_NAMES[id] })).toHaveCount(1);
  await expect(calc.getByText(en.calc.recHint.replace('{b}', BUSINESS_LABELS.en.vpn))).toBeVisible();
  // a step already passed can be reopened from the progress bar
  await calc.locator('.calc-steps').getByRole('button', { name: en.calc.steps[0] }).click();
  await expect(calc.getByRole('radio', { name: BUSINESS_LABELS.en.vpn })).toBeChecked();
});

test('header CTA opens the calculator page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/ru/about/');
  await page.locator('header').getByRole('link', { name: ru.nav.build }).click();
  await expect(page).toHaveURL(/\/ru\/build\/$/);
  await expect(page.locator('h1')).toHaveText(ru.pages.build.h1);
  await expect(calcOf(page).getByRole('heading', { name: new RegExp(ru.calc.q1) })).toBeVisible();
});
