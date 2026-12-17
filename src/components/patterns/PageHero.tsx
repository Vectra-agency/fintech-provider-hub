import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';

/**
 * P1b — short hero for inner pages (PRD §6.0): plain dark background with a soft top light.
 * Eyebrow, H1, sub, optional CTA (to the calculator at the bottom of the page by default), optional visual.
 */
export function PageHero({
  eyebrow,
  h1,
  sub,
  cta,
  ctaHref = '#lead',
  visual,
  children,
}: {
  eyebrow: string;
  h1: string;
  sub?: string;
  cta?: string;
  /** '#lead' = the calculator section of the same page; a t.me link opens Telegram */
  ctaHref?: string;
  visual?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(60rem_28rem_at_30%_-10%,rgb(255_255_255/0.06),transparent_70%)]" />
      </div>
      <div className={`section-inner relative z-10 grid items-center gap-12 pt-36 pb-20 lg:pt-44 lg:pb-28 ${visual ? 'lg:grid-cols-2' : ''}`}>
        <div className="flex max-w-[40rem] flex-col items-start">
          <p className="eyebrow hero-in">{eyebrow}</p>
          <h1 className="heading-page hero-in mt-5 [--hero-in-delay:80ms]">{h1}</h1>
          {sub && <p className="hero-in mt-6 text-base leading-relaxed text-white/75 sm:text-lg [--hero-in-delay:150ms]">{sub}</p>}
          {cta && (
            <div className="hero-in mt-9 [--hero-in-delay:200ms]">
              <Button
                href={ctaHref}
                variant="solid"
                icon={ctaHref.startsWith('#') ? 'arrow' : undefined}
                data-ev={ctaHref.startsWith('https://t.me/') ? 'request_demo' : 'calc_open'}
                data-placement="page_hero"
              >
                {cta}
              </Button>
            </div>
          )}
          {children}
        </div>
        {visual && <div className="hero-in [--hero-in-delay:300ms]">{visual}</div>}
      </div>
    </section>
  );
}
