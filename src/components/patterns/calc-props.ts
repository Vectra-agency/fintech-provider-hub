import 'server-only';
import type { Lang } from '@/lib/i18n';
import { pagePath } from '@/lib/routes';
import { getDict } from '@/content';
import type { ConfiguratorProps } from './Configurator';

/** Serializable props for the calculator island, from the dictionary of the page's language. */
export function calcProps(lang: Lang): Pick<ConfiguratorProps, 'lang' | 'labels' | 'products' | 'privacyHref'> {
  const d = getDict(lang);
  return {
    lang,
    labels: d.calc,
    products: d.sol.map(({ id, name, short, terms, pts }) => ({ id, name, short, terms, pts })),
    privacyHref: pagePath(lang, 'privacy'),
  };
}
