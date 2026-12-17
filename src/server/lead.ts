/**
 * Calculator request handler: validates the request and sends it to the team's Telegram group through a bot.
 * Pure Web API (Request/Response/fetch), no framework: the Vercel Function api/lead.ts and the local
 * server scripts/serve.ts both call it.
 *
 * Settings (Vercel → Project → Settings → Environment Variables):
 *   TG_BOT_TOKEN      bot token from @BotFather
 *   TG_CHAT_ID        group that receives requests (the bot must be a member; group ids start with -)
 *   LEAD_WEBHOOK_URL  optional: a CRM endpoint that gets the validated request as JSON
 * Without the bot settings it answers 503 and the site falls back to
 * "copy the request and send it on Telegram", so nothing is lost before the bot is set up.
 */
import { formatLead, parseLead } from '../content/products';

export interface Env {
  TG_BOT_TOKEN?: string;
  TG_CHAT_ID?: string;
  LEAD_WEBHOOK_URL?: string;
}

type Context = { request: Request; env: Env; waitUntil?: (p: Promise<unknown>) => void };
const TIMEOUT_MS = 10_000;

const MAX_BODY = 16 * 1024;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

export async function handleLead({ request, env, waitUntil }: Context): Promise<Response> {
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method' });
  if (!env.TG_BOT_TOKEN || !env.TG_CHAT_ID) return json(503, { ok: false, error: 'not_configured' });

  // only the site itself posts here (browsers always send Origin with a POST from fetch)
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) return json(403, { ok: false, error: 'origin' });
  if (!(request.headers.get('content-type') ?? '').includes('application/json')) return json(415, { ok: false, error: 'type' });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(413, { ok: false, error: 'size' });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: 'json' });
  }

  // honeypot filled in: a bot. Answer as if it worked and send nothing.
  const website = (body as { website?: unknown } | null)?.website;
  if (typeof website === 'string' && website.trim()) return json(200, { ok: true });

  const lead = parseLead(body);
  if (!lead) return json(400, { ok: false, error: 'invalid' });

  const sent = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TG_CHAT_ID, text: formatLead(lead, 'ru', true), link_preview_options: { is_disabled: true } }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  }).catch(() => null);
  if (!sent?.ok) return json(502, { ok: false, error: 'telegram' });

  if (env.LEAD_WEBHOOK_URL) {
    const hook = fetch(env.LEAD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ source: 'fintech-provider-hub', receivedAt: new Date().toISOString(), ...lead }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    }).catch(() => undefined);
    if (waitUntil) waitUntil(hook);
    else await hook;
  }

  return json(200, { ok: true });
}
