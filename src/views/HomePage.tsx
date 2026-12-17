import type { Lang } from '@/lib/i18n';
import { SectionDivider } from '@/components/layout/FrameLines';
import {
  HomeAbout,
  HomeCases,
  HomeHero,
  HomeHow,
  HomeManaged,
  HomeMarquee,
  HomeProjects,
  HomeShowcase,
  HomeSolutions,
} from '@/components/sections/home';
import { LeadSection } from '@/components/sections/LeadSection';

/**
 * Home. Since 2026-12-17: products and audience cases come right after the hero, the feature bento is gone
 * (its claims were replaced by the product cards), and the final section is the calculator.
 */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <main id="main" tabIndex={-1} data-page="home">
      <HomeHero lang={lang} />
      <HomeMarquee lang={lang} />
      <HomeSolutions lang={lang} />
      <SectionDivider />
      <HomeCases lang={lang} />
      <SectionDivider />
      <HomeShowcase lang={lang} />
      <SectionDivider />
      <HomeHow lang={lang} />
      <SectionDivider />
      <HomeManaged lang={lang} />
      <SectionDivider />
      <HomeProjects lang={lang} />
      <SectionDivider />
      <HomeAbout lang={lang} />
      <SectionDivider />
      <LeadSection lang={lang} />
    </main>
  );
}
