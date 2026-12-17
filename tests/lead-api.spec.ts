import { test, expect } from '@playwright/test';
import { handleLead as onRequestPost, type Env } from '../src/server/lead';

// The request handler behind /api/lead (Vercel Function api/lead.ts), called directly with a stubbed fetch.
const ORIGIN = 'https://site.test';
const VALID = {
  lang: 'en',
  page: '/cards/',
  business: 'exchanger',
  products: [{ id: 'cards', options: { type: ['virtual', 'bogus'], fee: ['with', 'without'], nope: ['x'] } }, { id: 'nope' }, { id: 'aml', options: {} }],
  project: 'Acme',
  volume: 2,
  contact: '@acme',
  comment: 'Hello\nthere',
};
const ENV: Env = { TG_BOT_TOKEN: 'T0KEN', TG_CHAT_ID: '42' };

const req = (body: unknown, headers: Record<string, string> = {}) =>
  new Request(`${ORIGIN}/api/lead`, {
    method: 'POST',
    headers: { origin: ORIGIN, 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

test.describe('POST /api/lead', () => {
  let calls: { url: string; body: Record<string, unknown> }[] = [];
  let status = 200;
  const realFetch = globalThis.fetch;

  test.beforeEach(({ browserName }) => {
    test.skip(browserName !== 'chromium', 'no browser involved: run once');
    calls = [];
    status = 200;
    globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
      calls.push({ url: String(url), body: JSON.parse(String(init?.body)) as Record<string, unknown> });
      return new Response('{}', { status });
    }) as typeof fetch;
  });
  test.afterEach(() => {
    globalThis.fetch = realFetch;
  });

  test('503 until the bot is configured', async () => {
    const res = await onRequestPost({ request: req(VALID), env: {} });
    expect(res.status).toBe(503);
    expect(calls).toHaveLength(0);
  });

  test('only POST', async () => {
    const res = await onRequestPost({ request: new Request(`${ORIGIN}/api/lead`), env: ENV });
    expect(res.status).toBe(405);
  });

  test('rejects other origins, wrong content type, bad JSON and incomplete requests', async () => {
    expect((await onRequestPost({ request: req(VALID, { origin: 'https://evil.test' }), env: ENV })).status).toBe(403);
    expect((await onRequestPost({ request: req(VALID, { 'content-type': 'text/plain' }), env: ENV })).status).toBe(415);
    expect((await onRequestPost({ request: req('{not json'), env: ENV })).status).toBe(400);
    expect((await onRequestPost({ request: req({ ...VALID, contact: '  ' }), env: ENV })).status).toBe(400);
    expect((await onRequestPost({ request: req({ ...VALID, business: 'bank' }), env: ENV })).status).toBe(400);
    expect((await onRequestPost({ request: req({ ...VALID, products: [{ id: 'nope' }] }), env: ENV })).status).toBe(400);
    expect((await onRequestPost({ request: req('x'.repeat(20_000)), env: ENV })).status).toBe(413);
    expect(calls).toHaveLength(0);
  });

  test('honeypot: answers 200 and sends nothing', async () => {
    const res = await onRequestPost({ request: req({ ...VALID, website: 'http://spam' }), env: ENV });
    expect(res.status).toBe(200);
    expect(calls).toHaveLength(0);
  });

  test('sends the validated request to the Telegram chat, in Russian', async () => {
    const res = await onRequestPost({ request: req(VALID), env: ENV });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe('https://api.telegram.org/botT0KEN/sendMessage');
    expect(calls[0]!.body.chat_id).toBe('42');
    const text = String(calls[0]!.body.text);
    expect(text).toContain('Бизнес: Обменник');
    expect(text).toContain('• Card Issuing API\n   Тип карт: Виртуальные\n   Setup Fee: С Setup Fee\n• AML API');
    expect(text).toContain('Оборот в месяц: $100 тыс. – 1 млн');
    expect(text).toContain('Контакт: @acme');
    expect(text).toContain('Требования: Hello\nthere');
    expect(text).toContain('Страница: /cards/ · EN');
    expect(text).not.toMatch(/bogus|nope/);
  });

  test('502 when Telegram refuses, so the site falls back to copy + Telegram', async () => {
    status = 400;
    expect((await onRequestPost({ request: req(VALID), env: ENV })).status).toBe(502);
  });

  test('optional CRM webhook gets the request as JSON', async () => {
    const pending: Promise<unknown>[] = [];
    const res = await onRequestPost({
      request: req(VALID),
      env: { ...ENV, LEAD_WEBHOOK_URL: 'https://crm.test/hook' },
      waitUntil: (p) => void pending.push(p),
    });
    await Promise.all(pending);
    expect(res.status).toBe(200);
    expect(calls.map((c) => c.url)).toEqual(['https://api.telegram.org/botT0KEN/sendMessage', 'https://crm.test/hook']);
    expect(calls[1]!.body).toMatchObject({ source: 'fintech-provider-hub', business: 'exchanger', contact: '@acme', products: [{ id: 'cards' }, { id: 'aml' }] });
  });
});
