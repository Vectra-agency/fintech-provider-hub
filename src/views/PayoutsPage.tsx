import type { Lang } from '@/lib/i18n';
import { getDict } from '@/content';
import { PageHero } from '@/components/patterns/PageHero';
import { SectionHead, Steps } from '@/components/ui/Bits';
import { MiniWidget } from '@/components/mockups/MiniWidget';
import { FitAndTerms, IncludedGrid, PhoneStage, Section } from '@/components/sections/blocks';
import { LeadSection } from '@/components/sections/LeadSection';

/** International Payouts C2C API: Alipay / WeChat top-ups, USDT → CNY. */
export function PayoutsPage({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const P = d.pages.payouts;
  return (
    <main id="main" tabIndex={-1} data-page="payouts">
      <PageHero eyebrow={P.eyebrow} h1={P.h1} sub={P.sub} cta={P.cta} visual={<PhoneStage lang={lang} names={P.phones} s={0.56} />} />

      <IncludedGrid heading={P.incH} items={P.inc} />

      {/* how a payout works + the 30-second quote widget */}
      <Section labelledBy="flow-h">
        <SectionHead heading={P.flowH} id="flow-h">
          <div className="bento-visual brandable !m-0 max-w-[24rem]">
            <MiniWidget kind="quote" lang={lang} />
          </div>
        </SectionHead>
        <Steps steps={P.flow} />
      </Section>

      <FitAndTerms fitH={P.fitH} fit={P.fit} termsH={P.termsH} terms={P.terms} cta={d.nav.build} />

      <LeadSection lang={lang} product="payouts" />
    </main>
  );
}
