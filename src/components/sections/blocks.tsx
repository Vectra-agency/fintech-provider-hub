import type { ReactNode } from 'react';
import type { Lang } from '@/lib/i18n';
import type { ScreenKey } from '@/content/types';
import { SectionDivider } from '@/components/layout/FrameLines';
import { Phones } from '@/components/mockups/Phone';
import { Checks, SectionHead } from '@/components/ui/Bits';
import { TwoPartHeading } from '@/components/ui/TwoPartHeading';
import { ArrowIcon } from '@/components/ui/icons';

/** Section shell with the reference rhythm; `divider` draws the 40px band above it. */
export function Section({
  id,
  labelledBy,
  children,
  divider = true,
  className = '',
}: {
  id?: string;
  labelledBy?: string;
  children: ReactNode;
  divider?: boolean;
  className?: string;
}) {
  return (
    <>
      {divider && <SectionDivider />}
      <section id={id} aria-labelledby={labelledBy} className={`section ${className}`}>
        <div className="section-inner">{children}</div>
      </section>
    </>
  );
}

/** P7 column card (reference pricing card): optional top slot, title, body. `featured` = highlighted column. */
export function PlanCard({
  featured,
  top,
  title,
  children,
  as: Tag = 'h3',
}: {
  featured?: boolean;
  top?: ReactNode;
  title: string;
  children?: ReactNode;
  as?: 'h2' | 'h3';
}) {
  return (
    <article className={`plan${featured ? ' is-featured' : ''}`} data-reveal="sm">
      <div className="plan-top !min-h-0 gap-5">
        {top}
        <Tag className="plan-name">{title}</Tag>
        {children}
      </div>
    </article>
  );
}

/** Feature card for grids (P5): title, text. */
export function FeatureCard({ title, text }: { title: string; text: string }) {
  return (
    <article className="card" data-reveal="sm">
      <h3 className="card-title">{title}</h3>
      <p className="card-text">{text}</p>
    </article>
  );
}

/** Brand-recolourable phones on a halo stage. */
export function PhoneStage({ lang, names, s = 0.56, fixed }: { lang: Lang; names: readonly ScreenKey[]; s?: number; fixed?: boolean }) {
  return (
    <div className={`phone-stage ${fixed ? 'br-ember' : 'brandable'}`}>
      <Phones names={names} lang={lang} s={s} fixed={fixed} />
    </div>
  );
}

/** Product page: "what's included" as a grid of cards (3 columns on wide screens). */
export function IncludedGrid({ heading, items, id = 'inc-h', sub }: { heading: string; items: readonly (readonly [string, string])[]; id?: string; sub?: string }) {
  return (
    <Section labelledBy={id}>
      <SectionHead heading={heading} sub={sub} id={id} />
      <div className={`grid gap-4 sm:grid-cols-2 ${items.length % 3 === 0 || items.length > 4 ? 'xl:grid-cols-3' : items.length === 4 ? 'xl:grid-cols-4' : ''}`}>
        {items.map(([t, x]) => (
          <FeatureCard key={t} title={t} text={x} />
        ))}
      </div>
    </Section>
  );
}

/** Product page: who it fits (checks) next to the terms card with a link to the calculator. */
export function FitAndTerms({
  fitH,
  fit,
  termsH,
  terms,
  cta,
}: {
  fitH: string;
  fit: readonly string[];
  termsH: string;
  terms: string;
  cta: string;
}) {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6" data-reveal>
          <TwoPartHeading text={fitH} />
          <Checks items={fit} />
        </div>
        <article className="card gap-5 self-start" data-reveal="sm">
          <h2 className="font-display text-3xl tracking-tight text-foreground">{termsH}</h2>
          <p className="card-text">{terms}</p>
          <a href="#lead" className="arrow-link" data-ev="calc_open" data-placement="terms">
            {cta}
            <ArrowIcon />
          </a>
        </article>
      </div>
    </Section>
  );
}
