import { test, expect, type Page } from '@playwright/test';
import { getDict } from '../src/content';
import { PAGE_KEYS, pagePath } from '../src/lib/routes';
import { LANGS } from '../src/lib/i18n';
import { ADDED } from '../src/content/added-strings';
import { WS } from '../src/content/wallet-strings';

const en = getDict('en');
const dataLayer = (page: Page) => page.evaluate(() => (window.dataLayer ?? []) as Record<string, unknown>[]);

// Telegram links open a new tab; keep tests offline and fast.
test.beforeEach(async ({ context }) => {
  await context.route(/https:\/\/t\.me\/.*/, (r) => r.fulfill({ status: 200, body: 'telegram' }));
});

// Hero shows the product (the wallet phone over its admin panel) in the first viewport — no video.
test.describe('hero product', () => {
  for (const [width, height] of [[1440, 900], [390, 844]] as const) {
    test(`wallet screen is visible above the fold at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      const scene = page.locator('.home-hero').getByRole('img', { name: ADDED.en.hero.label });
      await expect(scene).toBeVisible();
      const top = await page.locator('.home-hero .pp-phone').evaluate((el) => el.getBoundingClientRect().top);
      expect(top).toBeLessThan(height - 120);
      await expect(page.locator('video')).toHaveCount(0);
    });
  }

  test('Russian hero is localised', async ({ page }) => {
    await page.goto('/ru/');
    await expect(page.locator('.home-hero').getByRole('img', { name: ADDED.ru.hero.label })).toBeVisible();
    await expect(page.locator('.home-hero .scr')).toContainText(WS.ru.balanceLabel);
  });
});

// PRD §13 scenario 5 — marquee
test.describe('marquee', () => {
  test('animates, pauses on hover; duplicate list hidden from AT', async ({ page }) => {
    await page.goto('/');
    const track = page.locator('.marquee-track');
    expect(await track.evaluate((el) => getComputedStyle(el).animationName)).toBe('marquee');
    await page.locator('.marquee').hover();
    expect(await track.evaluate((el) => getComputedStyle(el).animationPlayState)).toBe('paused');
    await expect(page.locator('.marquee-dup')).toHaveAttribute('aria-hidden', 'true');
  });

  test('static with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    expect(await page.locator('.marquee-track').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
    await expect(page.locator('.marquee-dup')).toBeHidden();
  });
});

// PRD §13 scenario 6 — showcase tabs
test('showcase tabs: mouse and keyboard', async ({ page }) => {
  await page.goto('/');
  const tabs = page.getByRole('tablist').getByRole('tab');
  await expect(tabs).toHaveCount(4);
  const labels = en.home.show.tabs.map((t) => t.label);

  await tabs.nth(2).click();
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText(en.home.show.tabs[2]!.title);

  await tabs.nth(2).focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('tab', { name: labels[3] })).toBeFocused();
  await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Home');
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowDown'); // wraps
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');

  // roving tabindex + one visible panel
  expect(await tabs.evaluateAll((els) => els.map((e) => e.getAttribute('tabindex')))).toEqual(['0', '-1', '-1', '-1']);
  await expect(page.locator('[role="tabpanel"]:not([hidden])')).toHaveCount(1);
  expect((await dataLayer(page)).filter((e) => e.event === 'tab_select').length).toBeGreaterThan(2);
});

// PRD §13 scenario 7 — brand switcher
test('brand switcher recolours mockups, persists across pages, no flash', async ({ page }) => {
  await page.goto('/');
  const phone = page.locator('.phone.brandable').first();
  const accent = () => phone.evaluate((el) => getComputedStyle(el).getPropertyValue('--wbr').trim().toUpperCase());
  expect(await accent()).toBe('#58B779');
  await page.getByRole('button', { name: en.home.brands.ocean }).first().click();
  await expect(page.locator('html')).toHaveAttribute('data-brand', 'ocean');
  expect(await accent()).toBe('#6E9BFF');
  await expect(page.getByRole('button', { name: en.home.brands.ocean }).first()).toHaveAttribute('aria-pressed', 'true');
  expect((await dataLayer(page)).some((e) => e.event === 'brand_preview' && e.brand === 'ocean')).toBe(true);

  // fixed (Projects teaser) mockups keep the wallet's own green
  expect(await page.locator('.phone.br-mint').first().evaluate((el) => getComputedStyle(el).getPropertyValue('--wbr').trim().toUpperCase())).toBe('#58B779');

  // next page: palette applied by the head script, before React hydrates (no colour flash)
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      (window as unknown as { __brandAtDCL: string | null }).__brandAtDCL = document.documentElement.getAttribute('data-brand');
    });
  });
  await page.goto('/ru/wallet/');
  expect(await page.evaluate(() => (window as unknown as { __brandAtDCL: string | null }).__brandAtDCL)).toBe('ocean');
});

// PRD §13 scenario 8 (lead block) moved to calculator.spec.ts: the calculator replaced the topic chips.

// Analytics wiring for hero CTAs (PRD §11)
test('hero CTAs are tracked', async ({ page }) => {
  await page.goto('/');
  await page.locator('.home-hero').getByRole('link', { name: en.home.cta2 }).click();
  await expect(page).toHaveURL(/#solutions$/);
  let events = await dataLayer(page);
  expect(events.some((e) => e.event === 'explore_solutions' && e.page === 'home' && e.lang === 'en')).toBe(true);
  await page.locator('.home-hero').getByRole('link', { name: en.home.cta1 }).click();
  await expect(page).toHaveURL(/\/build\/$/);
  events = await dataLayer(page);
  expect(events.some((e) => e.event === 'calc_open' && e.placement === 'hero')).toBe(true);
});

// 7 products on the home page, each linking to its page; the cases link to the calculator with the business preselected
test('home lists every product and the audience cases', async ({ page }) => {
  await page.goto('/ru/');
  const ru = getDict('ru');
  const sol = page.locator('#solutions');
  for (const s of ru.sol) await expect(sol.getByRole('heading', { name: s.name, exact: true })).toBeVisible();
  await expect(sol.getByRole('link', { name: new RegExp(ru.home.solutions.more) })).toHaveCount(ru.sol.length);
  const cases = page.locator('#cases');
  await expect(cases.locator('.case')).toHaveCount(ru.home.cases.items.length);
  for (const c of ru.home.cases.items) await expect(cases.getByRole('heading', { name: c.title })).toBeVisible();
  // name = visible CTA + visually hidden ": <segment>" (WebKit joins the parts with different spacing)
  await cases.getByRole('link', { name: new RegExp(`^${ru.home.cases.cta}\\s*:\\s*${ru.home.cases.items[1]!.title}$`) }).click();
  await expect(page).toHaveURL(/\/ru\/build\/\?business=exchanger$/);
  await expect(page.locator('.calc')).toHaveAttribute('data-step', '2');
});

// Responsive: nothing sticks out of a 390 / 320 px viewport (min width 320, PRD §12)
for (const width of [320, 390]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const lang of LANGS)
      for (const p of PAGE_KEYS) {
        await page.goto(pagePath(lang, p));
        const offenders = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const scrollable = (el: Element | null): boolean => {
            for (let n = el?.parentElement; n && n !== document.body; n = n.parentElement) {
              const o = getComputedStyle(n).overflowX;
              if ((o === 'auto' || o === 'scroll' || o === 'hidden') && n.tagName !== 'MAIN') return true;
            }
            return false;
          };
          return [...document.querySelectorAll('main *, header *, footer *')]
            .filter((el) => {
              const r = el.getBoundingClientRect();
              return r.width > 0 && (r.right > vw + 1 || r.left < -1) && !scrollable(el) && !el.closest('[aria-hidden="true"]');
            })
            .slice(0, 5)
            .map((el) => `${el.tagName.toLowerCase()}.${String((el as HTMLElement).className).slice(0, 60)} right=${Math.round(el.getBoundingClientRect().right)}`);
        });
        expect(offenders, `${lang}/${p}`).toEqual([]);
      }
  });
}
