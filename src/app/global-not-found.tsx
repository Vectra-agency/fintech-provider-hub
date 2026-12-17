import type { Metadata } from 'next';
import { getDict } from '@/content';
import { DEFAULT_LANG, HTML_LANG, LANGS } from '@/lib/i18n';
import { pagePath } from '@/lib/routes';
import { FrameLines } from '@/components/layout/FrameLines';
import { LogoLockup } from '@/components/ui/Logo';
import { NotFoundTitle } from '@/components/layout/NotFoundTitle';
import { display } from '@/lib/fonts';
import { DEFAULT_BRAND } from '@/lib/brand';
import '@/styles/globals.css';


const en = getDict('en');
/** The 404 title of each prefixed language ("ru" → "Страница не найдена · Fintech Provider Hub"). */
const TITLES = Object.fromEntries(LANGS.filter((l) => l !== DEFAULT_LANG).map((l) => [l, `${getDict(l).meta['404']} · Fintech Provider Hub`]));
const CODES = Object.fromEntries(LANGS.map((l) => [l, HTML_LANG[l]]));

export const metadata: Metadata = {
  title: `${en.meta['404']} · Fintech Provider Hub`,
  // robots noindex is injected by Next.js for not-found pages; adding it here duplicates the tag.
};

/**
 * PRD §6.10 — one static 404 for every language: /ru/…, /zh/…, /es/… → that language, everything else →
 * English (the default locale at the root). The script runs before paint, so another language never flashes.
 */
const LANG_BOOT = `try{var t=${JSON.stringify(TITLES)},c=${JSON.stringify(CODES)},m=/^\\/([a-z]{2})(\\/|$)/.exec(location.pathname),l=m&&t[m[1]]?m[1]:'en',h=document.documentElement;h.lang=c[l];h.setAttribute('data-lang',l);if(t[l])document.title=t[l]}catch(e){}`;

export default function GlobalNotFound() {
  return (
    <html lang="en" data-lang="en" className={display.variable} data-brand={DEFAULT_BRAND}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} />
      </head>
      <body>
        <FrameLines />
        <NotFoundTitle titles={TITLES} />
        <main id="main" className="nf">
          <div className="lead-glow" aria-hidden="true" />
          {LANGS.map((lang) => {
            const d = getDict(lang);
            const P = d.pages['404'];
            return (
              <div key={lang} className={`nf-${lang} nf-lang section-inner relative flex flex-col items-center gap-6 text-center`} lang={HTML_LANG[lang]}>
                <a href={pagePath(lang, 'home')} className="mb-10">
                  <LogoLockup gradientId={`logo-g-404-${lang}`} />
                </a>
                <p className="eyebrow">404</p>
                <h1 className="heading-cta">{P.h1}</h1>
                <p className="section-lead max-w-md">{P.sub}</p>
                <a href={pagePath(lang, 'home')} className="btn btn-solid btn-md mt-4">
                  <span className="btn-solid-highlight" aria-hidden="true" />
                  <span className="btn-label">{P.cta}</span>
                </a>
              </div>
            );
          })}
        </main>
      </body>
    </html>
  );
}
