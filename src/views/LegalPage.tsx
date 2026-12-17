import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Lang } from '@/lib/i18n';
import { type LegalPageKey, pagePath, parsePath } from '@/lib/routes';
import { type Inline, type Paragraph, loadLegal } from '@/lib/legal';
import { BRAND_KEY } from '@/lib/brand';
import { getDict } from '@/content';
import { ADDED } from '@/content/added-strings';
import { PageHero } from '@/components/patterns/PageHero';

/** Plausible / Umami when NEXT_PUBLIC_ANALYTICS_PROVIDER is set at build time (lib/analytics-providers.ts). */
const ANALYTICS: Record<string, string> = { plausible: 'Plausible Analytics', umami: 'Umami' };
const analyticsName = ANALYTICS[process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER ?? ''];

function InlineText({ part, lang }: { part: Inline; lang: Lang }) {
  if (part.kind === 'text') return part.text;
  if (part.kind === 'bold') return <strong className="font-medium text-foreground">{part.text}</strong>;
  if (part.href.startsWith('/')) {
    // a path of the English documents ("/refund") → the same page in this language
    const { page } = parsePath(part.href);
    return (
      <Link href={page ? pagePath(lang, page) : part.href} className="legal-link">
        {part.text}
      </Link>
    );
  }
  return (
    <a href={part.href} className="legal-link" target="_blank" rel="noopener">
      {part.text}
    </a>
  );
}

const Para = ({ p, lang }: { p: Paragraph; lang: Lang }) => (
  <>
    {p.map((part, i) => (
      <InlineText key={i} part={part} lang={lang} />
    ))}
  </>
);

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t border-white/[0.09] pt-8">
      <h2 className="font-display text-2xl tracking-tight text-foreground">{heading}</h2>
      {children}
    </section>
  );
}

/** Cookie Policy: what this website actually stores, kept next to the code that stores it. */
function CookieInventory({ lang }: { lang: Lang }) {
  const C = ADDED[lang].legal.cookies;
  return (
    <Section heading={C.h}>
      <p className="leading-relaxed text-white/65">{C.intro}</p>
      {/* scrolls sideways on narrow screens: focusable so keyboard users can scroll it */}
      <div className="legal-table-wrap" role="region" aria-label={C.h} tabIndex={0}>
        <table className="legal-table">
          <thead>
            <tr>
              {C.cols.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>{BRAND_KEY}</code>
              </td>
              {C.brand.map((c) => (
                <td key={c}>{c}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="leading-relaxed text-white/65">{analyticsName ? C.analytics.replace('{provider}', analyticsName) : C.noAnalytics}</p>
      <p className="leading-relaxed text-white/65">{C.consent}</p>
    </Section>
  );
}

/**
 * A legal document (footer «Legal»): the text from src/content/legal/<lang>/, the company lines and
 * version under the title, a note on translations, and on the Cookie Policy the inventory of what the
 * site stores, placed before the closing contact section.
 */
export function LegalPage({ lang, page }: { lang: Lang; page: LegalPageKey }) {
  const d = getDict(lang);
  const doc = loadLegal(lang, page);
  const note = ADDED[lang].legal.translation;
  const contact = doc.sections.at(-1)!;
  const body = doc.sections.slice(0, -1);
  return (
    <main id="main" tabIndex={-1} data-page={page}>
      <PageHero eyebrow={d.footer.legal} h1={doc.title} />
      <section className="section-inner pb-24 lg:pb-32">
        <div className="flex max-w-[46rem] flex-col gap-10">
          <div className="flex flex-col gap-1.5 text-sm leading-relaxed text-white/55">
            {note && (
              <p className="mb-3 text-white/70">
                {note.before}
                <Link href={pagePath('en', page)} hrefLang="en" className="legal-link">
                  {note.link}
                </Link>
                {note.after}
              </p>
            )}
            {doc.meta.map((p, i) => (
              <p key={i}>
                <Para p={p} lang={lang} />
              </p>
            ))}
          </div>
          {body.map((s) => (
            <Section key={s.heading} heading={s.heading}>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-white/65">
                  <Para p={p} lang={lang} />
                </p>
              ))}
            </Section>
          ))}
          {page === 'cookies' && <CookieInventory lang={lang} />}
          <Section heading={contact.heading}>
            {contact.paragraphs.map((p, i) => (
              <p key={i} className="leading-relaxed text-white/65">
                <Para p={p} lang={lang} />
              </p>
            ))}
          </Section>
        </div>
      </section>
    </main>
  );
}
