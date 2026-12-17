import type { Lang } from '@/lib/i18n';
import { getDict } from '@/content';
import { PageHero } from '@/components/patterns/PageHero';
import { Checks, Note } from '@/components/ui/Bits';
import { Frame } from '@/components/ui/Frame';
import { TwoPartHeading } from '@/components/ui/TwoPartHeading';
import { FitAndTerms, IncludedGrid, PhoneStage, Section } from '@/components/sections/blocks';
import { LeadSection } from '@/components/sections/LeadSection';

/** Card Issuing API. The "we don't issue cards" disclaimer is mandatory (PRD §9.3). */
export function CardsPage({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const P = d.pages.cards;
  return (
    <main id="main" tabIndex={-1} data-page="cards">
      <PageHero eyebrow={P.eyebrow} h1={P.h1} sub={P.sub} cta={P.cta} visual={<PhoneStage lang={lang} names={P.phones} s={0.5} />} />

      <IncludedGrid heading={P.incH} items={P.inc} />

      {/* BIN geography | issuing and top-ups by API */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6" data-reveal>
            <TwoPartHeading text={P.binH} />
            <p className="section-lead">{P.binP}</p>
            <ul className="flex flex-wrap gap-3">
              {P.bins.map((b) => (
                <li key={b} className="bin">
                  <span>BIN</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6" data-reveal>
            <TwoPartHeading text={P.apiH} />
            <Checks items={P.api} />
          </div>
        </div>
      </Section>

      {/* card management in the app: uses, requirements, two phones; disclaimer below */}
      <Section labelledBy="mgmt-h">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-8" data-reveal>
            <TwoPartHeading text={P.mgmtH} id="mgmt-h" />
            <div className="flex flex-col gap-4">
              <h3 className="font-medium text-foreground">{P.useH}</h3>
              <Checks items={P.uses} />
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-medium text-foreground">{P.reqH}</h3>
              <Checks items={P.req} />
            </div>
          </div>
          <Frame>
            <div className="px-2 py-10 sm:px-6">
              <PhoneStage lang={lang} names={P.mgmtPhones} s={0.55} />
            </div>
          </Frame>
        </div>
        <Note className="mt-10">{P.disc}</Note>
      </Section>

      <FitAndTerms fitH={P.fitH} fit={P.fit} termsH={P.termsH} terms={P.terms} cta={d.nav.build} />

      <LeadSection lang={lang} product="cards" />
    </main>
  );
}
