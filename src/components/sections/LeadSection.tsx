import type { Lang } from '@/lib/i18n';
import type { ProductId } from '@/content/types';
import { getDict } from '@/content';
import { TwoPartHeading } from '@/components/ui/TwoPartHeading';
import { Frame } from '@/components/ui/Frame';
import { Configurator } from '@/components/patterns/Configurator';
import { calcProps } from '@/components/patterns/calc-props';

/**
 * P8 — final CTA band: the calculator (replaces the PRD §7.6 topic chips since 2026-12-17).
 * On a product page that product is ticked from the start. `big` = the Contact page variant.
 */
export function LeadSection({ lang, product, big = false }: { lang: Lang; product?: ProductId; big?: boolean }) {
  const C = getDict(lang).calc;
  return (
    <section id="lead" aria-labelledby="lead-h" className={`section lead-section${big ? ' is-big' : ''}`}>
      <div className="lead-glow" aria-hidden="true" />
      <div className="section-inner relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center" data-reveal>
          <TwoPartHeading text={C.h2} id="lead-h" className="heading-cta" second="gradient" />
          <p className="section-lead max-w-xl">{C.sub}</p>
        </div>
        <Frame className="mx-auto mt-12 max-w-4xl">
          <div className="p-5 sm:p-8">
            <Configurator {...calcProps(lang)} initialProduct={product} />
          </div>
        </Frame>
      </div>
    </section>
  );
}
