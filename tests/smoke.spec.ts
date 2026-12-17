import { test, expect, type APIRequestContext } from '@playwright/test';
import { HTML_LANG, LANGS } from '../src/lib/i18n';
import { getDict } from '../src/content';
import { pagePath } from '../src/lib/routes';

// URL scheme: English is the default at "/" (no prefix, no language redirect), Russian under /ru/.
test.describe('locale roots', () => {
  test('"/" is English even for a Russian browser', async ({ page }) => {
    await page.setExtraHTTPHeaders({ 'Accept-Language': 'ru-RU,ru;q=0.9' });
    const res = await page.goto('/');
    expect(res?.status()).toBe(200);
    expect(res?.url()).toMatch(/\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  // Vercel first adds the trailing slash (308), then applies the vercel.json redirects (308)
  const landsOn = async (request: APIRequestContext, from: string) => {
    const first = await request.get(from, { maxRedirects: 0 });
    expect(first.status(), from).toBe(308);
    const res = await request.get(from);
    expect(res.status(), from).toBe(200);
    return new URL(res.url()).pathname;
  };

  test('old /en/ URLs redirect permanently to the unprefixed pages (vercel.json)', async ({ request }) => {
    for (const [from, to] of [['/en/', '/'], ['/en', '/'], ['/en/wallet/', '/wallet/'], ['/en/about', '/about/'], ['/en/payments/', '/payouts/']] as const)
      expect(await landsOn(request, from), from).toBe(to);
  });

  test('old solution pages redirect permanently to their successors', async ({ request }) => {
    for (const [from, to] of [
      ['/payments/', '/payouts/'],
      ['/payments', '/payouts/'],
      ['/development/', '/white-label/'],
      ['/ru/payments/', '/ru/payouts/'],
      ['/ru/development/', '/ru/white-label/'],
    ] as const)
      expect(await landsOn(request, from), from).toBe(to);
  });
});

// PRD §13 scenario 1 (partial until M2): language roots respond with correct <html lang>.
for (const lang of LANGS) {
  test(`${pagePath(lang, 'home')} renders with lang=${HTML_LANG[lang]}`, async ({ page }) => {
    const res = await page.goto(pagePath(lang, 'home'));
    expect(res?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', HTML_LANG[lang]);
  });
}

// PRD §13 scenario 10.
test('unknown path → 404 page with noindex, language from the path', async ({ page }) => {
  const res = await page.goto('/definitely-missing/');
  expect(res?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(getDict('en').pages['404'].h1);
  await expect(page.getByRole('link', { name: getDict('en').pages['404'].cta })).toHaveAttribute('href', '/');

  for (const lang of ['ru', 'zh', 'es'] as const) {
    await page.goto(`/${lang}/definitely-missing/`);
    await expect(page.locator('html')).toHaveAttribute('lang', HTML_LANG[lang]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(getDict(lang).pages['404'].h1);
    await expect(page).toHaveTitle(new RegExp(getDict(lang).meta['404']));
  }
});
