/**
 * Content checks for the dictionaries of every language (en.ts, ru.ts, zh.ts, es.ts, admin, screens, wallet
 * screens) and the calculator data (products.ts).
 *
 * Until 2026-11-19 the copy had to match the prototype verbatim; since then the owner edits it directly,
 * so this script guards structure and the owner's standing copy rules instead:
 *  - every language has the same object keys as EN (list lengths may differ);
 *  - two-part headings ([part1, part2]) have no empty parts or stray whitespace;
 *  - meta descriptions fit META_DESC_MAX;
 *  - Hong Kong appears only in the footer, legal pages, company details and the card BIN lists;
 *  - no prices on the site (owner's decision 2026-12-17): no "$10 000"-style amounts outside volume ranges and mockups;
 *  - every product has a page, a dictionary entry and calculator options; every case is a calculator business;
 *  - Russian says "панель управления" / "панель администратора", never "админка".
 *
 *   pnpm check:content
 */
import { getDict } from '../src/content';
import { ADM } from '../src/content/admin';
import { SS } from '../src/content/screens';
import { WS } from '../src/content/wallet-strings';
import { LANGS } from '../src/lib/i18n';
import { META_DESC_MAX, metaDesc } from '../src/content/meta';
import { PAGE_KEYS, PRODUCTS_WITHOUT_PAGE } from '../src/lib/routes';
import { BUSINESS_IDS, OPTIONS, PRODUCT_IDS, PRODUCT_NAMES, RECOMMENDED } from '../src/content/products';

const errors: string[] = [];
let strings = 0;

type Visit = (value: string, path: string) => void;
function walk(v: unknown, path: string, visit: Visit) {
  if (typeof v === 'string') return void (strings++, visit(v, path));
  if (typeof v === 'function') return void visit((v as (s: string) => string)('X'), `${path}()`);
  if (Array.isArray(v)) {
    if (v.length === 2 && v.every((x) => typeof x === 'string') && v.some((p) => p !== p.trim() || !p))
      errors.push(`${path}: heading/pair part is empty or has stray whitespace`);
    return v.forEach((x, i) => walk(x, `${path}[${i}]`, visit));
  }
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`, visit);
}

const en = getDict('en');

// 1. every language has the same object keys as English
function keys(a: unknown, b: unknown, path: string, lang: string) {
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) return;
  const ka = new Set(Object.keys(a));
  const kb = new Set(Object.keys(b));
  for (const k of ka) if (!kb.has(k)) errors.push(`${lang}.${path}${k}: missing (exists in en)`);
  for (const k of kb) if (!ka.has(k)) errors.push(`en.${path}${k}: missing (exists in ${lang})`);
  for (const k of ka) if (kb.has(k)) keys((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], `${path}${k}.`, lang);
}
for (const lang of LANGS) if (lang !== 'en') keys(en, getDict(lang), '', lang);

// 2–4. per-string rules
const HK = /hong\s*kong|гонконг|香港/i;
const HK_ALLOWED =
  /^((en|ru|zh|es)\.(footer\.rights|pages\.(privacy|terms)\.|pages\.about\.co\b|pages\.cards\.(bins|inc\[2\])|sol\[1\]\.pts\[2\])|OPTIONS\.cards\[2\]\.)/; // [2] = the BIN group
// a price: currency sign + 4+ digit amount (volume ranges like "$5–20M" and "$100k" don't match)
const PRICE = /[$€₽]\s?\d[\d\s.,]{3,}|\d[\d\s.,]{3,}\s?(\$|usd|€|eur|₽|руб)/i;
const sources: [unknown, string][] = [
  ...LANGS.flatMap((l): [unknown, string][] => [
    [getDict(l), l],
    [ADM[l], `ADM.${l}`],
    [SS[l], `SS.${l}`],
    [WS[l], `WS.${l}`],
  ]),
  [OPTIONS, 'OPTIONS'],
];
for (const [src, name] of sources)
  walk(src, name, (s, path) => {
    if (HK.test(s) && !HK_ALLOWED.test(path)) errors.push(`${path}: mentions Hong Kong outside the footer/legal pages — "${s}"`);
    if (/админк/i.test(s)) errors.push(`${path}: "админка" → "панель управления" / "панель администратора" — "${s}"`);
    if (!/^(SS|ADM|WS)\./.test(name) && PRICE.test(s)) errors.push(`${path}: looks like a price (prices are not shown on the site) — "${s}"`);
  });

// 5. portfolio consistency
for (const lang of LANGS) {
  const d = getDict(lang);
  const ids = d.sol.map((p) => p.id);
  if (ids.join() !== PRODUCT_IDS.join()) errors.push(`${lang}.sol: ids ${ids.join()} ≠ PRODUCT_IDS ${PRODUCT_IDS.join()}`);
  for (const p of d.sol) if (p.name !== PRODUCT_NAMES[p.id]) errors.push(`${lang}.sol.${p.id}: name "${p.name}" ≠ "${PRODUCT_NAMES[p.id]}"`);
  for (const c of d.home.cases.items) if (!BUSINESS_IDS.includes(c.id) || !RECOMMENDED[c.id].length) errors.push(`${lang}.home.cases.${c.id}: not a calculator business with recommendations`);
  if (d.calc.steps.length !== 4) errors.push(`${lang}.calc.steps: the calculator has 4 steps`);
}
for (const id of PRODUCT_IDS) {
  const pageless = (PRODUCTS_WITHOUT_PAGE as readonly string[]).includes(id);
  const paged = (PAGE_KEYS as readonly string[]).includes(id);
  if (!paged && !pageless) errors.push(`product ${id}: no page in PAGES and not in PRODUCTS_WITHOUT_PAGE`);
  if (paged && pageless) errors.push(`product ${id}: in PRODUCTS_WITHOUT_PAGE but has a page in PAGES`);
  if (!OPTIONS[id].length) errors.push(`product ${id}: no calculator options`);
}

for (const lang of LANGS)
  for (const page of [...PAGE_KEYS, '404'] as const) {
    const d = metaDesc(lang, page);
    if (!d) errors.push(`metaDesc.${lang}.${page}: empty`);
    if (d.length > META_DESC_MAX) errors.push(`metaDesc.${lang}.${page}: ${d.length} > ${META_DESC_MAX} chars`);
    if (HK.test(d)) errors.push(`metaDesc.${lang}.${page}: mentions Hong Kong`);
  }

if (errors.length) {
  console.error(`✖ ${errors.length} content problem(s):\n` + errors.map((e) => '  ' + e).join('\n'));
  process.exit(1);
}
console.log(`✓ content OK: ${strings} strings checked`);
