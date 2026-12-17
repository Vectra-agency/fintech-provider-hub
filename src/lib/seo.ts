import type { Metadata } from 'next';
import { HTML_LANG, LANGS, type Lang, OG_LOCALE, tgUrl } from './i18n';
import { type PageKey, NOINDEX_PAGES, pagePath } from './routes';
import { getDict } from '@/content';
import { metaDesc } from '@/content/meta';
import { COMPANY } from './company';

export const SITE_NAME = 'Fintech Provider Hub';

/**
 * Canonical/hreflang/sitemap/OG base. TODO(Q3): set NEXT_PUBLIC_SITE_URL to the real domain at launch.
 * Until then Vercel builds use the project's production domain (system env VERCEL_PROJECT_PRODUCTION_URL).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'https://fintech-provider-hub.vercel.app'
).replace(/\/$/, '');

export function pageTitle(lang: Lang, page: PageKey): string {
  const d = getDict(lang);
  return page === 'home' ? d.meta.home : `${d.meta[page]} · ${SITE_NAME}`;
}

/** hreflang → path of the page in every language, x-default = the English page (the default locale). */
export function hreflangs(page: PageKey, base = ''): Record<string, string> {
  return { ...Object.fromEntries(LANGS.map((l) => [HTML_LANG[l], base + pagePath(l, page)])), 'x-default': base + pagePath('en', page) };
}

/** PRD §10: title, description, canonical, hreflang for every language, OG/Twitter, noindex for legal pages under review. */
export function pageMetadata(lang: Lang, page: PageKey): Metadata {
  const title = pageTitle(lang, page);
  const description = metaDesc(lang, page);
  const url = pagePath(lang, page);
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: hreflangs(page),
    },
    robots: NOINDEX_PAGES.has(page) ? { index: false, follow: true } : undefined,
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      // Q5 default: one image per language (scripts/make-brand-assets.ts)
      images: [{ url: `/og/${lang}.png`, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [`/og/${lang}.png`] },
  };
}

/** PRD §10 JSON-LD: Organization (with the legal entity and its registered address) + WebSite. */
export function jsonLd(lang: Lang, description: string) {
  const org = `${SITE_URL}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: SITE_NAME,
        legalName: COMPANY.name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'RM 10, Unit A, 7/F, Harbour Sky, 28 Sze Shan Street',
          addressLocality: 'Yau Tong',
          addressRegion: 'Hong Kong',
          addressCountry: 'HK',
        },
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo-512.png`,
        description,
        sameAs: [tgUrl()],
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: tgUrl(), availableLanguage: ['English', 'Russian', 'Chinese', 'Spanish'] },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        inLanguage: HTML_LANG[lang],
        publisher: { '@id': org },
      },
    ],
  };
}
