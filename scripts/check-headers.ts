/**
 * Post-build check of vercel.json, where the production headers live (Vercel applies them; Next's static
 * export can't). PRD §12: CSP connect-src = 'self' + the analytics origin only. If an analytics endpoint
 * is configured for the build, its origin must already be in vercel.json, or the browser would block it.
 *
 *   pnpm build   (runs it after next build)
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type Rule = { source: string; headers: { key: string; value: string }[] };
const rules = (JSON.parse(readFileSync(join(process.cwd(), 'vercel.json'), 'utf8')) as { headers: Rule[] }).headers;
const csp = rules.flatMap((r) => r.headers).find((h) => h.key === 'Content-Security-Policy')?.value;
if (!csp) throw new Error('check-headers: no Content-Security-Policy in vercel.json');
const connect = /connect-src ([^;]+)/.exec(csp)?.[1] ?? '';

const endpoint = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT;
if (!endpoint) {
  console.log(`check-headers: CSP connect-src ${connect} (no analytics endpoint)`);
  process.exit(0);
}
const origin = new URL(endpoint).origin;
if (!connect.split(/\s+/).includes(origin)) {
  console.error(`✖ check-headers: add ${origin} to connect-src in vercel.json (analytics endpoint ${endpoint})`);
  process.exit(1);
}
console.log(`check-headers: connect-src includes ${origin}`);
