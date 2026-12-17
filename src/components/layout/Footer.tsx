import Link from 'next/link';
import type { Lang } from '@/lib/i18n';
import { TG_HANDLE, tgUrl } from '@/lib/i18n';
import { LEGAL_PAGES, pagePath, productPath } from '@/lib/routes';
import { COMPANY } from '@/lib/company';
import { getDict } from '@/content';
import { LogoLockup } from '@/components/ui/Logo';
import { TelegramIcon } from '@/components/ui/icons';

/**
 * PRD §5 footer in the reference layout: logo + tagline + Telegram; Solutions; Company; Legal (the six documents).
 * Bottom row: company details and the legal disclaimer (instead of the reference's "All systems operational"), ©.
 * The disclaimer is mandatory on every page (PRD §9.1).
 */
export function Footer({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  return (
    <footer className="relative bg-black">
      <div className="section-inner relative z-10">
        <div className="footer-grid pt-16 pb-12 lg:pt-20">
          <div className="flex flex-col gap-5">
            <Link href={pagePath(lang, 'home')} className="self-start">
              <LogoLockup gradientId="logo-g-footer" />
            </Link>
            <p className="max-w-[24rem] text-sm leading-relaxed text-white/60">{d.footer.tag}</p>
            <a
              href={tgUrl()}
              target="_blank"
              rel="noopener"
              className="footer-link inline-flex items-center gap-2 self-start"
              data-ev="contact_click"
              data-placement="footer"
            >
              <TelegramIcon size={16} />
              Telegram @{TG_HANDLE}
            </a>
          </div>
          <FooterCol title={d.nav.solutions} links={[...d.sol.map((s): [string, string] => [productPath(lang, s.id), s.name]), [pagePath(lang, 'build'), d.nav.build]]} />
          <FooterCol
            title={d.footer.company}
            links={[
              [pagePath(lang, 'projects'), d.nav.projects],
              [pagePath(lang, 'about'), d.nav.about],
              [pagePath(lang, 'contact'), d.nav.contact],
            ]}
          />
          <FooterCol title={d.footer.legal} links={LEGAL_PAGES.map((p): [string, string] => [pagePath(lang, p), d.meta[p]])} />
        </div>
        <div className="flex flex-col gap-6 border-t border-white/10 py-8 text-sm text-white/55 md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="flex max-w-[70ch] flex-col gap-4">
            <address className="text-xs leading-relaxed text-white/60 not-italic">
              <span className="block font-medium text-white/80">{COMPANY.name}</span>
              <span className="block">{COMPANY.registration}</span>
              <span className="block">{COMPANY.address}</span>
            </address>
            <p className="text-xs leading-relaxed text-white/50">{d.footer.disc}</p>
          </div>
          <p className="shrink-0">{d.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h2 className="mb-6 text-sm font-medium text-white">{title}</h2>
      <ul className="flex flex-col gap-4">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="footer-link">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
