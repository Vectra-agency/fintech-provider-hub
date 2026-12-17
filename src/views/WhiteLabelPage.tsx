import Link from 'next/link';
import type { Lang } from '@/lib/i18n';
import { pagePath } from '@/lib/routes';
import { getDict } from '@/content';
import { PageHero } from '@/components/patterns/PageHero';
import { Checks, SectionHead, Steps } from '@/components/ui/Bits';
import { Frame } from '@/components/ui/Frame';
import { TwoPartHeading } from '@/components/ui/TwoPartHeading';
import { ArrowIcon } from '@/components/ui/icons';
import { BrandSwitcher } from '@/components/mockups/BrandSwitcher';
import { AdminBlock } from '@/components/sections/home';
import { FitAndTerms, IncludedGrid, PhoneStage, Section } from '@/components/sections/blocks';
import { LeadSection } from '@/components/sections/LeadSection';

/** White Label Fintech Solutions: turnkey development under the client's brand. */
export function WhiteLabelPage({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const P = d.pages.whitelabel;
  return (
    <main id="main" tabIndex={-1} data-page="whitelabel">
      <PageHero eyebrow={P.eyebrow} h1={P.h1} sub={P.sub} cta={P.cta} visual={<PhoneStage lang={lang} names={P.phones} s={0.5} />} />

      <IncludedGrid heading={P.incH} items={P.inc} />

      {/* your name, your colors: phone + brand switcher */}
      <Section labelledBy="brand-h">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-6" data-reveal>
            <TwoPartHeading text={P.brandH} id="brand-h" />
            <p className="section-lead">{P.brandP}</p>
            <Checks items={P.brandPts} />
            <BrandSwitcher label={d.home.tryBrand} names={d.home.brands} align="start" />
          </div>
          <Frame>
            <div className="px-4 py-10">
              <PhoneStage lang={lang} names={['cards']} s={0.6} />
            </div>
          </Frame>
        </div>
      </Section>

      <Section labelledBy="adm-h">
        <SectionHead heading={P.adminH} sub={P.adminP} id="adm-h" />
        <AdminBlock lang={lang} className="" />
      </Section>

      <Section labelledBy="proc-h">
        <SectionHead heading={P.procH} id="proc-h">
          <Link href={pagePath(lang, 'projects')} className="arrow-link">
            {P.example}
            <ArrowIcon />
          </Link>
        </SectionHead>
        <Steps steps={P.proc} />
      </Section>

      <FitAndTerms fitH={P.fitH} fit={P.fit} termsH={P.termsH} terms={P.terms} cta={d.nav.build} />

      <LeadSection lang={lang} product="whitelabel" />
    </main>
  );
}
