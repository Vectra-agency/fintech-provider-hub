/**
 * Local stand-in for Vercel: serves the static export (out/) the way the Vercel deployment does,
 * so e2e tests and previews exercise the real routing rules:
 *  - trailing slash first, as on Vercel (next.config trailingSlash): /build → 308 /build/;
 *  - then redirects and headers from vercel.json (the path patterns we use: `:name`, `:name*`, `:name(.*)`, `(.*)`, `has: host`);
 *  - /api/lead → src/server/lead.ts (TG_BOT_TOKEN / TG_CHAT_ID from the environment; without them 503);
 *  - unknown paths → out/404.html with status 404.
 * Over plain http on localhost it drops `upgrade-insecure-requests` and HSTS: WebKit would otherwise
 * upgrade every asset request to https://localhost and load nothing.
 *
 *   pnpm build && pnpm start            (port 3000; --port N to change)
 */
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { handleLead } from '../src/server/lead';

type Header = { key: string; value: string };
type HeaderRule = { source: string; has?: { type: string; value: string }[]; headers: Header[] };
type Redirect = { source: string; destination: string; permanent?: boolean; statusCode?: number };

const ROOT = process.cwd();
const OUT = join(ROOT, 'out');
const portArg = process.argv.indexOf('--port');
const PORT = Number(portArg > 0 ? process.argv[portArg + 1] : process.env.PORT || 3000);
const config = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8')) as { headers: HeaderRule[]; redirects: Redirect[] };

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webmanifest': 'application/manifest+json',
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** path-to-regexp subset used in vercel.json → RegExp with named values */
function compile(source: string) {
  const names: string[] = [];
  let re = '^';
  let last = 0;
  const token = /\/:(\w+)\*|:(\w+)\(\.\*\)|:(\w+)|\(\.\*\)/g;
  for (let m = token.exec(source); m; m = token.exec(source)) {
    re += esc(source.slice(last, m.index));
    if (m[2]) {
      names.push(m[2]);
      re += '(.*)';
    } else if (m[1]) {
      names.push(m[1]);
      re += '(?:/(.*))?';
    } else if (m[3]) {
      names.push(m[3]);
      re += '([^/]+)';
    } else {
      names.push(String(names.length));
      re += '(.*)';
    }
    last = token.lastIndex;
  }
  return { re: new RegExp(`${re}${esc(source.slice(last))}/?$`), names };
}
const match = (source: string, path: string) => {
  const { re, names } = compile(source);
  const m = re.exec(path);
  return m ? Object.fromEntries(names.map((n, i) => [n, m[i + 1] ?? ''])) : null;
};

function headersFor(path: string, host: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const rule of config.headers) {
    if (!match(rule.source, path)) continue;
    if (rule.has?.some((c) => c.type === 'host' && !new RegExp(`^${c.value}$`).test(host))) continue;
    for (const { key, value } of rule.headers) out[key] = value;
  }
  // plain http on localhost: see the header comment
  delete out['Strict-Transport-Security'];
  if (out['Content-Security-Policy']) out['Content-Security-Policy'] = out['Content-Security-Policy'].replace(/;\s*upgrade-insecure-requests/, '');
  return out;
}

function file(path: string): string | null {
  const p = normalize(join(OUT, decodeURIComponent(path)));
  if (!p.startsWith(OUT)) return null;
  for (const candidate of [p, join(p, 'index.html')]) {
    try {
      if (statSync(candidate).isFile()) return candidate;
    } catch {
      /* not there */
    }
  }
  return null;
}

async function body(req: IncomingMessage): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  return Buffer.concat(chunks);
}

async function handle(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  const path = url.pathname;
  const host = url.hostname;
  const send = (status: number, headers: Record<string, string>, data?: Buffer | string) => {
    res.writeHead(status, headers);
    res.end(req.method === 'HEAD' ? undefined : data);
  };

  // the site posts to /api/lead/ (trailing slash, like every URL here); Vercel 308s /api/lead to it
  if (path === '/api/lead/') {
    const request = new Request(url, {
      method: req.method,
      headers: Object.entries(req.headers).flatMap(([k, v]) => (v === undefined ? [] : [[k, String(v)] as [string, string]])),
      body: req.method === 'GET' || req.method === 'HEAD' ? undefined : new Uint8Array(await body(req)),
    });
    const r = await handleLead({
      request,
      env: { TG_BOT_TOKEN: process.env.TG_BOT_TOKEN, TG_CHAT_ID: process.env.TG_CHAT_ID, LEAD_WEBHOOK_URL: process.env.LEAD_WEBHOOK_URL },
    });
    return send(r.status, { ...headersFor(path, host), ...Object.fromEntries(r.headers) }, Buffer.from(await r.arrayBuffer()));
  }

  if (!path.endsWith('/') && !extname(path)) return send(308, { Location: `${path}/${url.search}` });

  for (const r of config.redirects) {
    const params = match(r.source, path);
    if (!params) continue;
    const to = r.destination.replace(/:(\w+)\*?/g, (_, n: string) => params[n] ?? '').replace(/\/{2,}/g, '/');
    return send(r.statusCode ?? (r.permanent ? 308 : 307), { Location: to + url.search });
  }

  const found = file(path);
  if (found) return send(200, { ...headersFor(path, host), 'Content-Type': TYPES[extname(found)] ?? 'application/octet-stream' }, readFileSync(found));
  return send(404, { ...headersFor(path, host), 'Content-Type': TYPES['.html']! }, readFileSync(join(OUT, '404.html')));
}

createServer((req, res) => {
  handle(req, res).catch((e: unknown) => {
    console.error(e);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
}).listen(PORT, '127.0.0.1', () => console.log(`serving out/ like Vercel on http://localhost:${PORT}`));
