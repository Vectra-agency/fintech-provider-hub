import type { Lang } from '@/lib/i18n';
import { getDict } from '@/content';
import { PageHero } from '@/components/patterns/PageHero';
import { Checks, SectionHead, Steps } from '@/components/ui/Bits';
import { AdminBlock } from '@/components/sections/home';
import { FitAndTerms, IncludedGrid, PhoneStage, Section } from '@/components/sections/blocks';
import { MiniWidget } from '@/components/mockups/MiniWidget';
import { LeadSection } from '@/components/sections/LeadSection';

/** Wallet Infrastructure API (product 1 of the portfolio). */
export function WalletPage({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const P = d.pages.wallet;
  return (
    <main id="main" tabIndex={-1} data-page="wallet">
      <PageHero eyebrow={P.eyebrow} h1={P.h1} sub={P.sub} cta={P.cta} visual={<PhoneStage lang={lang} names={P.phones} s={0.5} />} />

      <IncludedGrid heading={P.incH} items={P.inc} />

      {/* included in the price: the Alipay quote widget beside the list */}
      <Section labelledBy="incl-h">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6" data-reveal>
            <h2 id="incl-h" className="heading-2">
              {P.inclH}
            </h2>
            <p className="section-lead">{P.inclP}</p>
            <Checks items={P.incl} />
          </div>
          <div className="bento-visual brandable !m-0 mx-auto w-full max-w-[26rem]" data-reveal="sm">
            <MiniWidget kind="quote" lang={lang} />
          </div>
        </div>
      </Section>

      <Section labelledBy="adm-h">
        <SectionHead heading={P.adminH} sub={P.adminP} id="adm-h" />
        <AdminBlock lang={lang} className="" />
      </Section>

      <FitAndTerms fitH={P.fitH} fit={P.fit} termsH={P.termsH} terms={P.terms} cta={d.nav.build} />

      <Section labelledBy="steps-h">
        <SectionHead heading={P.stepsH} id="steps-h" />
        <Steps steps={d.home.how.steps} />
      </Section>

      <LeadSection lang={lang} product="wallet" />
    </main>
  );
}
