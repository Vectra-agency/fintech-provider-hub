import { DEFAULT_LANG, LANGS, type Lang } from './i18n';
import type { ProductId } from '@/content/products';

/**
 * PRD §5, updated 2026-12-17 for the 7-product portfolio and the legal section. Key → path segment ('' = home).
 * Product keys equal ProductId (src/content/products.ts), except products without a page (PRODUCTS_WITHOUT_PAGE).
 * Old /payments/ and /development/ → redirects in vercel.json.
 */
export const PAGES = {
  home: '',
  wallet: 'wallet',
  cards: 'cards',
  qr: 'qr-payments',
  payouts: 'payouts',
  ramp: 'on-off-ramp',
  whitelabel: 'white-label',
  build: 'build',
  projects: 'projects',
  about: 'about',
  contact: 'contact',
  // legal section (footer «Legal»), texts in src/content/legal/<lang>/<doc>.md
  terms: 'terms',
  privacy: 'privacy',
  amlPolicy: 'aml',
  risk: 'risk',
  refund: 'refund',
  cookies: 'cookies',
} as const;

export type PageKey = keyof typeof PAGES;
export const PAGE_KEYS = Object.keys(PAGES) as PageKey[];

/** The legal documents in footer order. */
export const LEGAL_PAGES = ['terms', 'privacy', 'amlPolicy', 'risk', 'refund', 'cookies'] as const satisfies readonly PageKey[];
export type LegalPageKey = (typeof LEGAL_PAGES)[number];

/** Pages served with noindex until the owner's legal review (PRD §6.9, Q8). */
export const NOINDEX_PAGES: ReadonlySet<PageKey> = new Set<PageKey>(LEGAL_PAGES);

/**
 * Products without a page of their own open the calculator with themselves ticked. AML API since
 * 2026-12-17: its page is gone and /aml/ is the AML policy.
 */
export const PRODUCTS_WITHOUT_PAGE = ['aml'] as const satisfies readonly ProductId[];
type ProductWithPage = Exclude<ProductId, (typeof PRODUCTS_WITHOUT_PAGE)[number]>;
const hasPage = (id: ProductId): id is ProductWithPage => !(PRODUCTS_WITHOUT_PAGE as readonly ProductId[]).includes(id);

export function productPath(lang: Lang, id: ProductId): string {
  return hasPage(id) ? pagePath(lang, id) : `${pagePath(lang, 'build')}?product=${id}`;
}

/** Home-page anchors (PRD §5). */
export type HomeAnchor = 'solutions' | 'cases';

/** English is the default locale at the root without a prefix; the others live under /<code>/. */
export const LANG_PREFIX: Record<Lang, string> = { en: '', ru: '/ru', zh: '/zh', es: '/es' };

export function pagePath(lang: Lang, page: PageKey, hash?: HomeAnchor): string {
  const seg = PAGES[page];
  return `${LANG_PREFIX[lang]}/${seg ? `${seg}/` : ''}${hash ? `#${hash}` : ''}`;
}

/** Inverse of pagePath: "/wallet/" → en/wallet, "/ru/wallet/" → ru/wallet; unknown segment → page undefined. */
export function parsePath(pathname: string): { lang: Lang; page: PageKey | undefined } {
  const parts = pathname.split('/').filter(Boolean);
  const prefixed = LANGS.find((l) => l !== DEFAULT_LANG && parts[0] === l);
  const lang: Lang = prefixed ?? DEFAULT_LANG;
  if (prefixed) parts.shift();
  if (parts.length > 1) return { lang, page: undefined };
  const seg = parts[0] ?? '';
  return { lang, page: PAGE_KEYS.find((k) => PAGES[k] === seg) };
}
