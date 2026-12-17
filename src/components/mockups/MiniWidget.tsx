import type { Lang } from '@/lib/i18n';
import { SS } from '@/content/screens';
import { WIDGETS, type WidgetKind } from './widgets';

/** Decorative fragment of the wallet UI (aria-hidden), on the wallet's own dark surface. */
export function MiniWidget({ kind, lang }: { kind: WidgetKind; lang: Lang }) {
  return <div className="scr scr-widget brandable" aria-hidden="true" dangerouslySetInnerHTML={{ __html: WIDGETS[kind](SS[lang]) }} />;
}
