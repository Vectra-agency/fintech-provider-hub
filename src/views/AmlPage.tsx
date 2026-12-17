import type { Lang } from '@/lib/i18n';
import { getDict } from '@/content';
import { PageHero } from '@/components/patterns/PageHero';
import { Checks, SectionHead } from '@/components/ui/Bits';
import { FitAndTerms, IncludedGrid, Section } from '@/components/sections/blocks';
import { StackPipeline } from '@/components/sections/StackPipeline';
import { LeadSection } from '@/components/sections/LeadSection';

/** AML API: 9 providers behind one API. Visual: the check as a pipeline, our API layer highlighted. */
export function AmlPage({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const P = d.pages.aml;
  return (
    <main id="main" tabIndex={-1} data-page="aml">
      <PageHero eyebrow={P.eyebrow} h1={P.h1} sub={P.sub} cta={P.cta} visual={<StackPipeline title={P.stackH} layers={P.stack} ours={2} />} />

      <IncludedGrid heading={P.incH} items={P.inc} />

      <Section labelledBy="why-h">
        <SectionHead heading={P.whyH} id="why-h" className="!mb-0">
          <Checks items={P.why} />
        </SectionHead>
      </Section>

      <FitAndTerms fitH={P.fitH} fit={P.fit} termsH={P.termsH} terms={P.terms} cta={d.nav.build} />

      <LeadSection lang={lang} product="aml" />
    </main>
  );
}
