/**
 * Mini-widgets: fragments of the phone screens shown at natural size (wallet and payouts pages).
 * Server-only HTML strings, aria-hidden.
 */
import 'server-only';
import type { ScreenStrings } from '@/content/types';
import { e, parts } from './screens';

export type WidgetKind = 'quote';

type L = ScreenStrings & Record<string, string>;

export const WIDGETS: Record<WidgetKind, (L: L) => string> = {
  // from the Alipay payout screen: amounts and the rate locked with the 30-second timer
  quote: (L) =>
    parts.pairCard(L, ['USDT', '140.45'], ['CNY', '1 000']) +
    parts.details([[e(L.rate), `<span class="rt">1 USDT = 7.12 ¥<span class="cd">0:21</span></span>`]]),
};
