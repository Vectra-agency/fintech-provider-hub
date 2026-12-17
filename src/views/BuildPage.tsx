import type { Lang } from '@/lib/i18n';
import { getDict } from '@/content';
import { PageHero } from '@/components/patterns/PageHero';
import { Frame } from '@/components/ui/Frame';
import { Configurator } from '@/components/patterns/Configurator';
import { calcProps } from '@/components/patterns/calc-props';

/** /build/ — the calculator on its own page; ?business=…&product=… preselect (links from the audience cases). */
export function BuildPage({ lang }: { lang: Lang }) {
  const P = getDict(lang).pages.build;
  return (
    <main id="main" tabIndex={-1} data-page="build">
      <PageHero eyebrow={P.eyebrow} h1={P.h1} sub={P.sub} />
      <section className="section !pt-0" aria-label={P.h1}>
        <div className="section-inner">
          <Frame className="mx-auto max-w-4xl">
            <div id="lead" className="p-5 sm:p-8">
              <Configurator {...calcProps(lang)} readQuery />
            </div>
          </Frame>
        </div>
      </section>
    </main>
  );
}
