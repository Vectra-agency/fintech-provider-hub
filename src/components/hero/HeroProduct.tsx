import type { Lang } from '@/lib/i18n';
import { ADDED } from '@/content/added-strings';
import { SS } from '@/content/screens';
import { AdminView } from '@/components/mockups/AdminShell';
import { SCREENS } from '@/components/mockups/screens';

/**
 * Home hero visual: the product first. The wallet home screen (white-label-wallet design, YOURBRAND
 * logo) in front, its admin panel further back in greyscale. Pure HTML/CSS, server-rendered, no JS
 * and no video. The phone follows the brand switcher like every other mockup. Sizes per breakpoint
 * live in components.css (.hero-stage, .hero-phone .pp-phone); one accessible label for the scene.
 */
export function HeroProduct({ lang }: { lang: Lang }) {
  return (
    <div className="hero-stage" role="img" aria-label={ADDED[lang].hero.label}>
      <div className="hero-admin" aria-hidden="true">
        <div className="hero-admin-in">
          <AdminView lang={lang} decorative url={null} />
        </div>
      </div>
      <div className="hero-phone brandable">
        <div className="pp-phone" aria-hidden="true">
          <div className="phone-in">
            <span className="island" />
            <div className="scr" dangerouslySetInnerHTML={{ __html: SCREENS.wallet(SS[lang], lang) }} />
          </div>
        </div>
      </div>
    </div>
  );
}
