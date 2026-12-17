/**
 * Phone screens of the wallet, drawn after the white-label-wallet app (its Figma «Вариант DARK» and the
 * running Mini App): warm dark surfaces, the aurora backdrop, white action discs, the floating tab bar.
 * The client's logo is the placeholder YOURBRAND; the aurora, the card art and the brand accent follow
 * the palette of the brand switcher (--wg1…3, --wart, --wring, --wbr in mockups.css).
 * HTML strings, rendered on the server only (no client JS). Dictionary text is escaped.
 */
import 'server-only';
import type { Lang } from '@/lib/i18n';
import type { ScreenKey, ScreenStrings } from '@/content/types';
import { WS } from '@/content/wallet-strings';

type L = ScreenStrings & Record<string, string>;
type W = (typeof WS)[Lang];

export const e = (s: string | undefined): string =>
  (s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* 24 × 24 stroke icons; the admin mockup uses the first group, the wallet screens the Lucide set below. */
const IC: Record<string, string> = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  wallet: '<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 7l11-3v3"/><circle cx="16" cy="13.5" r="1.2"/>',
  card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/>',
  at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/>',

  headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  userRound: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  arrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  scanQr: '<path d="M17 12v4a1 1 0 0 1-1 1h-4"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M17 8V7"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M7 17h.01"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><rect x="7" y="7" width="5" height="5" rx="1"/>',
  layoutGrid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  walletL: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  creditCard: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  dollar: '<path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  snowflake: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.8L12 6.5l2.5-1.7M9.5 19.2L12 17.5l2.5 1.7M4.6 10.6l2.3-1.5-.2-2.9M19.4 13.4l-2.3 1.5.2 2.9M4.6 13.4l2.3 1.5-.2 2.9M19.4 10.6l-2.3-1.5.2-2.9"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
  shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  landmark: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>',
};
export function ic(n: string, s = 20, w = 2): string {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
}

/** Neutral "your brand" mark: stands in for card-scheme logos. */
export function mark(s = 44, fill = 'var(--wbr)'): string {
  return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><path d="M7 41C7 20 19 7 41 7C41 28 28 41 7 41Z" style="fill:${fill}"/><path d="M14 34L30 18" stroke="#060403" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/></svg>`;
}

/* Deterministic pseudo-QR, dark on the white plate. */
function qr(size: number): string {
  const n = 25, c = 6;
  let seed = 7, r = '';
  const rnd = (): number => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (finder(x, y)) continue; if (rnd() > 0.52) r += `M${x * c} ${y * c}h${c}v${c}h-${c}z`; }
  const f = (x: number, y: number) => `<rect x="${x * c + 3}" y="${y * c + 3}" width="${6 * c}" height="${6 * c}" rx="7" fill="none" stroke="#060403" stroke-width="${c}"/><rect x="${x * c + 2 * c}" y="${y * c + 2 * c}" width="${3 * c}" height="${3 * c}" rx="3" fill="#060403"/>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${n * c} ${n * c}" aria-hidden="true"><path d="${r}" fill="#060403"/>${f(0, 0)}${f(n - 7, 0)}${f(0, n - 7)}</svg>`;
}

/* Coin marks, simplified: the colour and glyph a user recognises, drawn in 32 × 32. */
const glyph = (t: string, size = 15) => `<text x="16" y="21.4" text-anchor="middle" font-size="${size}" font-weight="700" fill="#fff">${t}</text>`;
const COIN: Record<string, readonly [string, string]> = {
  USDT: ['#26A17B', '<path d="M10 9h12v3h-4.5v12h-3V12H10z" fill="#fff"/><ellipse cx="16" cy="15.8" rx="7.2" ry="2.2" fill="none" stroke="#fff" stroke-width="1.6"/>'],
  TON: ['#0098EA', '<path d="M10.4 10.4h11.2c.9 0 1.4 1 1 1.7L16 23.4l-6.6-11.3c-.4-.7.1-1.7 1-1.7z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 10.6v12.5" stroke="#fff" stroke-width="1.8"/>'],
  ETH: ['#3D3B45', '<path d="M16 6.5l-6 9.8 6 3.6 6-3.6z" fill="#fff"/><path d="M10 17.6l6 8 6-8-6 3.6z" fill="#fff" fill-opacity=".7"/>'],
  BNB: ['#F3BA2F', '<path d="M16 7.6l2.7 2.7L16 13l-2.7-2.7zM10.3 13.3L13 16l-2.7 2.7L7.6 16zM21.7 13.3l2.7 2.7-2.7 2.7L19 16zM16 19l2.7 2.7L16 24.4l-2.7-2.7zM16 13.4l2.6 2.6-2.6 2.6-2.6-2.6z" fill="#fff"/>'],
  SOL: ['#1D1631', '<path d="M11.6 10.4h11l-2.2 2.4h-11zM9.4 14.8h11l2.2 2.4h-11zM11.6 19.2h11l-2.2 2.4h-11z" fill="#C3A8FF"/>'],
  CNY: ['#C8102E', glyph('¥')],
  RUB: ['#2A2825', glyph('₽')],
};
function coin(code: string, s = 40): string {
  const [bg, g] = COIN[code] ?? ['#2A2825', glyph(code.charAt(0))];
  return `<svg class="coin" width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="${bg}"/>${g}</svg>`;
}

/* Aurora: the wallet's backdrop, five blurred light curtains (Figma Backdrop, 402 × 874). */
const CURTAINS = [
  [-184.74, -161.83, 220, 520, 30, 3, 0.6, 45],
  [-38.73, -213.63, 120, 620, 18, 2, 0.35, 25],
  [110.8, -192.76, 90, 560, 12, 1, 0.28, 20],
  [101.16, -244.75, 150, 700, 24, 2, 0.4, 30],
  [293.43, -178.96, 80, 520, 8, 1, 0.22, 17.5],
] as const;
const aurora = (subtle?: boolean) =>
  `<div class="au${subtle ? ' subtle' : ''}">${CURTAINS.map(
    ([x, y, w, h, r, g, o, b]) => `<i style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${r}deg);background:var(--wg${g});opacity:${o};filter:blur(${b}px)"></i>`,
  ).join('')}</div>`;

const statusBar = (): string =>
  `<div class="sbar"><span>9:41</span><span class="sb"><svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="27" height="13" viewBox="0 0 27 13" aria-hidden="true"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="18" height="9" rx="2"/><rect x="24.5" y="4" width="2" height="5" rx="1" opacity=".4"/></svg></span></div>`;
const HOME_BAR = '<span class="hi"></span>';

const rb = (icon: string, cls = '') => `<span class="rb${cls}">${ic(icon, 24, icon === 'chevronLeft' ? 2 : 1.75)}</span>`;
/** Tab root header: the client's logo, support and profile. */
const tabHeader = () => `<div class="th"><span class="logo">YOUR<b>BRAND</b></span><span>${rb('headphones')}${rb('userRound')}</span></div>`;
/** Inner screen header: back, centred title, an optional action on the right. */
const navHeader = (title: string, right?: string) => `<div class="nh">${rb('chevronLeft')}<h3>${e(title)}</h3>${right ? rb(right, ' r') : ''}</div>`;
const tabBar = (L: L, on: 0 | 1) =>
  `<div class="wfade"></div><div class="tb">${(
    [
      ['walletL', L.nWallet],
      ['creditCard', L.nCards],
      ['layoutGrid', L.nServices],
    ] as const
  ).map(([i, t], k) => `<span${k === on ? ' class="on"' : ''}>${ic(i, 24, 1.75)}${e(t)}</span>`).join('')}</div>`;
const cta = (label: string, sub?: string) => `<div class="wfade short"></div><span class="wb cta">${e(label)}${sub ? `<small>${e(sub)}</small>` : ''}</span>`;
const action = (icon: string, label: string) => `<span class="act"><i>${ic(icon, 24, 1.75)}</i>${e(label)}</span>`;
const section = (title: string, link: string) => `<div class="sh"><b>${e(title)}</b><span>${e(link)}${ic('chevronRight', 16, 1.75)}</span></div>`;
const label = (t: string) => `<span class="lb">${e(t)}</span>`;
const chips = (on = 'TRC-20') => `<div class="chips">${['TRC-20', 'TON', 'ERC-20', 'BEP-20', 'Solana'].map((c) => `<span${c === on ? ' class="on"' : ''}>${c}</span>`).join('')}</div>`;
const details = (rows: readonly (readonly [string, string])[]) => `<div class="gl dc">${rows.map(([k, v]) => `<div><span class="k">${k}</span><span class="v">${v}</span></div>`).join('')}</div>`;
const listRow = (icon: string, title: string, value = '', brand = false) =>
  `<div class="lr"><i class="ri${brand ? ' br' : ''}">${ic(icon, 20, 1.75)}</i><span class="tt">${e(title)}</span>${value ? `<span class="vv">${e(value)}</span>` : ''}</div>`;

/* Promo banner of the home screen (Figma PromoBanner · Light): rings, a disc and the 3D shield. */
const PROMO_ART =
  '<span class="glow"></span><span class="disc"></span>' +
  '<svg class="rings" width="224" height="224" viewBox="0 0 224 224" fill="none" aria-hidden="true"><circle cx="112" cy="112" r="45.5" stroke="#060403" stroke-opacity=".16"/><circle cx="112" cy="112" r="65.5" stroke="#060403" stroke-opacity=".1" stroke-dasharray="1.5 4" stroke-linecap="round"/><circle cx="112" cy="112" r="87.5" stroke="#060403" stroke-opacity=".06"/><circle cx="112" cy="112" r="111.5" stroke="#060403" stroke-opacity=".035"/><circle cx="152.2" cy="136" r="2.5" fill="#060403" fill-opacity=".5"/><circle cx="54.4" cy="177.6" r="2" fill="#060403" fill-opacity=".35"/><circle cx="167.7" cy="43.1" r="1.5" fill="#060403" fill-opacity=".3"/></svg>' +
  '<svg class="shield" width="70" height="73" viewBox="0 0 70 73" aria-hidden="true"><ellipse cx="36" cy="64" rx="20" ry="4" fill="#060403" opacity=".14"/><path d="M38 7C45.68 12.6 54.32 14.47 62 14.47V34.07C62 49 51.44 57.4 38 63C24.56 57.4 14 49 14 34.07V14.47C21.68 14.47 30.32 12.6 38 7Z" fill="#1E1A17"/><path d="M34 4C41.68 9.6 50.32 11.47 58 11.47V31.07C58 46 47.44 54.4 34 60C20.56 54.4 10 46 10 31.07V11.47C17.68 11.47 26.32 9.6 34 4Z" fill="#060403"/><path d="M34 9C40.08 13.5 46.92 15 53 15V30.75C53 42.75 44.64 49.5 34 54C23.36 49.5 15 42.75 15 30.75V15C21.08 15 27.92 13.5 34 9Z" fill="#1E1A17"/><path d="M34 9C40.08 13.5 46.92 15 53 15V21C41 21 27 28 15 36V15C21.08 15 27.92 13.5 34 9Z" fill="#fff" fill-opacity=".08"/><path d="M25 32L31.5 38.5L43 25" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g fill="#060403"><path d="M61.5 9l.44 2.06L64 11.5l-2.06.44L61.5 14l-.44-2.06L59 11.5l2.06-.44z"/><path d="M5.75 20l.31 1.44 1.44.31-1.44.31-.31 1.44-.31-1.44L4 21.75l1.44-.31z"/><path d="M61.5 43l.27 1.23 1.23.27-1.23.27-.27 1.23-.27-1.23L60 44.5l1.23-.27z"/></g></svg>';
const promo = (W: W) =>
  `<div class="promo">${PROMO_ART}<span class="pb">${e(W.promoBadge)}</span><b>${e(W.promoTitle1)}<br>${e(W.promoTitle2)}</b><small>${e(W.promoText)}</small></div>`;

/* Virtual card (Figma PaymentCard): concentric arcs on the card-art colour, balance, name, number. */
const RINGS =
  '<svg class="rg" viewBox="0 0 370 216" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><circle cx="340" cy="130" r="170" fill="none" stroke-width="34" opacity=".55"/><circle cx="340" cy="130" r="130" fill="none" stroke-width="26" opacity=".43"/><circle cx="340" cy="130" r="92" fill="none" stroke-width="26" opacity=".31"/></svg>';
function payCard(L: L, o: { bal: string; name: string; num: string; eye?: boolean; pen?: boolean; art?: 'graphite' | 'flame' }): string {
  return (
    `<div class="pc${o.art ? ` ${o.art}` : ''}">${RINGS}<div class="in">` +
    `<span class="top"><span class="lbl">${e(L.balance)}${o.eye ? ic('eye', 16, 1.75) : ''}</span><b class="amt">${o.bal}</b></span>` +
    `<span class="bt"><span class="nm"><span>${o.name}${o.pen ? `<i class="pen">${ic('pencil', 14, 2)}</i>` : ''}</span><span class="num">${o.num}</span></span>${mark(34, '#fff')}</span>` +
    `</div></div>`
  );
}

/** "You send / You get" card of a payout, the rate locked under it (swap PairCard of the wallet). */
function pairCard(L: L, from: readonly [string, string], to: readonly [string, string], foot?: string): string {
  const side = (role: string, [code, amount]: readonly [string, string]) =>
    `<div class="pr">${coin(code, 40)}<span class="t"><small>${e(role)}</small><b>${amount}</b></span><span class="cur">${code}${ic('chevronDown', 16, 2.4)}</span></div>`;
  return `<div class="gl pair">${side(L.youSend, from)}<div class="pdv"><i>${ic('arrowDown', 22, 1.9)}</i></div>${side(L.youGet, to)}${foot ?? ''}</div>`;
}

const freezeSheet = (L: L, cls = '') =>
  `<div class="sht${cls}"><span class="gr"></span><span class="fz">${ic('snowflake', 32, 1.75)}</span><b class="ttl">${e(L.frzQ)}</b><span class="txt">${e(L.frzD)}</span>` +
  `<span class="wb">${ic('snowflake', 20, 2)}${e(L.freeze)}</span><span class="wb gh">${e(L.cancel)}</span></div>`;

function cardsScreen(L: L, lang: Lang, sheet?: boolean): string {
  const W = WS[lang];
  const op = (kind: 'in' | 'card' | 'fail', title: string, date: string, amount: string) =>
    `<div class="op"><i class="oi">${ic(kind === 'in' ? 'arrowDown' : kind === 'fail' ? 'x' : 'creditCard', 20, 1.9)}</i>` +
    `<span class="t"><b>${e(title)}</b><small>${e(date)}</small></span>` +
    `<span class="v"><b${kind === 'in' ? ' class="pos"' : kind === 'fail' ? ' class="dim"' : ''}>${amount}</b>${kind === 'fail' ? `<span class="bdg neg">${e(L.declined)}</span>` : ''}</span></div>`;
  return (
    `${aurora()}${statusBar()}<div class="bd g16"><div class="nh root"><h3>${e(L.myCards)}</h3>${rb('plus', ' r')}</div>` +
    `<div class="car">${payCard(L, { bal: '$412.70', name: e(L.main), num: '•••• 4137', eye: true, pen: true })}${payCard(L, { bal: '$73.50', name: e(L.subs), num: '•••• 9021', eye: true, art: 'graphite' })}</div>` +
    `<div class="dots"><i class="on"></i><i></i></div>` +
    `<div class="acts pad">${action('arrowDown', W.cardTopUp)}${action('snowflake', L.freeze)}${action('info', W.cardInfo)}</div>` +
    `<div>${section(L.ops, W.showMore)}<div class="ops">${op('in', L.o1, L.o1d, '+$100.00')}${op('card', L.o2, L.o2d, '−$20.00')}${op('fail', L.o3, L.o3d, '−$7.07')}${op('card', L.o4, L.o4d, '−$379.00')}</div></div>` +
    `</div>${tabBar(L, 1)}${HOME_BAR}` +
    (sheet ? `<div class="ov"></div>${freezeSheet(L, ' abs')}` : '')
  );
}

export const SCREENS: Record<ScreenKey, (L: L, lang: Lang) => string> = {
  wallet(L, lang) {
    const W = WS[lang];
    const asset = (code: string, name: string, amount: string, fiat: string) =>
      `<div class="ar">${coin(code, 40)}<span class="t"><b>${code}</b><small>${name}</small></span><span class="v"><b>${amount}</b><small>${fiat}</small></span>${ic('chevronRight', 20, 1.75)}</div>`;
    return (
      `${aurora()}${statusBar()}<div class="bd">${tabHeader()}` +
      `<div class="bal"><span>${e(W.balanceLabel)}</span><b>$1,211.35</b></div>` +
      `<div class="acts">${action('arrowDown', L.topup)}${action('arrowUp', W.send)}${action('scanQr', W.pay)}${action('layoutGrid', L.nServices)}</div>` +
      `${promo(W)}` +
      `<div class="assets">${section(W.assets, W.allAssets)}<div>${asset('USDT', 'Tether', '612.45', '$612.45')}${asset('TON', 'Toncoin', '52.75', '$245.68')}${asset('SOL', 'Solana', '1.2346', '$178.40')}${asset('ETH', 'Ethereum', '0.0405', '$126.12')}${asset('BNB', 'BNB', '0.0812', '$48.70')}</div></div>` +
      `</div>${tabBar(L, 0)}${HOME_BAR}`
    );
  },

  deposit(L, lang) {
    const W = WS[lang];
    return (
      `${aurora(true)}${statusBar()}<div class="bd g16">${navHeader(W.depositTitle, 'help')}` +
      `<div class="grp">${label(W.asset)}<div class="gl asc">${coin('USDT', 44)}<span class="t"><b>USDT</b><small>Tether</small></span><span class="v"><b>${e(W.change)}</b><small>${e(W.balanceShort)}</small></span>${ic('chevronRight', 20, 1.75)}</div></div>` +
      `<div class="grp">${label(L.network)}${chips()}</div>` +
      `<div class="gl addr"><span class="qrp">${qr(152)}</span><span class="bdg info">${e(W.networkBadge)}</span><span class="mono">TQ7mK3vX9aR2bN5cH<br>8wE4tY6uJ1kpL2fD8</span>` +
      `<div class="two"><span class="wb md">${ic('copy', 18, 1.9)}${e(W.copy)}</span><span class="wb md sec">${e(W.share)}</span></div></div>` +
      `<div class="al">${ic('alert', 20, 1.9)}<span>${e(L.addrNote)}</span></div>` +
      `<div class="grp">${label(W.terms)}<div class="gl lg">${listRow('dollar', W.minimum, '1 USDT')}${listRow('clock', W.crediting, W.confirmations)}</div></div>` +
      `</div>${HOME_BAR}`
    );
  },

  issue(L, lang) {
    const W = WS[lang];
    return (
      `${aurora(true)}${statusBar()}<div class="bd g16">${navHeader(L.newCard)}` +
      `${payCard(L, { bal: '$0', name: 'ALEX M', num: '•••• ••••' })}` +
      `<div class="hl"><b>${e(L.virt)}</b><span>${e(L.virtDesc)}</span></div>` +
      `<div class="gl lg">${listRow('zap', L.v1, '', true)}${listRow('walletL', L.v2, '', true)}${listRow('shieldCheck', L.v3, '', true)}</div>` +
      `<div class="hl"><b>${e(W.details)}</b></div>` +
      details([[e(L.issueFee), e(L.yourPrice)], [e(L.monthly), e(L.yourPrice)], [e(W.cardType), e(W.virtual)]]) +
      `</div>${cta(L.issueBtn)}${HOME_BAR}`
    );
  },

  setup(L, lang) {
    const W = WS[lang];
    const swatch = (name: string, art: '' | 'graphite' | 'flame', on?: boolean) =>
      `<span class="dsw${on ? ' on' : ''}"><i class="pc${art ? ` ${art}` : ''}">${RINGS}</i>${e(name)}</span>`;
    return (
      `${aurora(true)}${statusBar()}<div class="bd g16">${navHeader(L.virt)}` +
      `${payCard(L, { bal: '$0', name: e(L.travel), num: '•••• ••••' })}` +
      `<div class="grp">${label(L.design)}<div class="sws">${swatch(W.signature, '', true)}${swatch(L.graphite, 'graphite')}${swatch(L.flame, 'flame')}</div></div>` +
      `<div class="grp">${label(L.cardName)}<div class="gl fld row"><span>${e(L.travel)}</span><span class="dim">${L.travel.length}/20</span></div><span class="hint">${e(L.onlyYou)}</span></div>` +
      details([[e(L.issueFee), e(L.yourPrice)], [e(L.fromWallet), '612.45 USDT']]) +
      `</div>${cta(L.issueBtn)}${HOME_BAR}`
    );
  },

  cards: (L, lang) => cardsScreen(L, lang),
  freeze: (L, lang) => cardsScreen(L, lang, true),

  wdUsdt(L, lang) {
    const W = WS[lang];
    return (
      `${aurora(true)}${statusBar()}<div class="bd g16">${navHeader(L.wdUsdt)}` +
      `<span class="sub">${e(L.avail)}</span>` +
      `<div class="grp">${label(L.network)}${chips()}</div>` +
      `<div class="gl fld"><span class="lb">${e(L.recipient)}</span><span class="mono left">TLm4qR8sV2xN6bH9cK3wP7yDzF5gJ1aE2u</span></div>` +
      `<div class="two"><span class="wb md sec">${ic('clipboard', 18, 1.9)}${e(W.paste)}</span><span class="wb md sec">${ic('scanQr', 18, 1.9)}${e(W.scanQr)}</span></div>` +
      `<div class="gl fld"><span class="lb">${e(L.amount)}</span><span class="amtl"><b>150.00</b><span>USDT</span><i>${e(L.max)}</i></span></div>` +
      details([[e(L.netFee), e(L.netFeeV)]]) +
      `<div class="gl fld"><span class="lb">${e(L.code2fa)}</span><span class="amtl code"><span class="dim">${e(L.code2faPh)}</span><i>${e(L.pasteB)}</i></span></div>` +
      `</div>${cta(W.continue)}${HOME_BAR}`
    );
  },

  wdAlipay(L) {
    return (
      `${aurora(true)}${statusBar()}<div class="bd g16">${navHeader(L.wdAli)}` +
      `<span class="sub">${e(L.wdAliSub)}</span>` +
      pairCard(L, ['USDT', '140.45'], ['CNY', '1 000'], `<div class="pf"><span>${e(L.avail)}</span><b>${e(L.all2)}</b></div>`) +
      details([[e(L.rate), `<span class="rt">1 USDT = 7.12 ¥<span class="cd">0:21</span></span>`], [e(L.fee), e(L.feeV)]]) +
      `<span class="wnote">${e(L.rateNote)}</span>` +
      `<div class="grp">${label(L.recip)}<div class="seg"><span class="on">${e(L.accData)}</span><span>${e(L.qrCode)}</span></div><div class="gl fld"><span class="lb">${e(L.accNo)}</span><span class="dim">7-9001234567</span></div></div>` +
      `</div>${cta(L.wdAliBtn, L.wdAliBtnS)}${HOME_BAR}`
    );
  },

  wdRub(L, lang) {
    const W = WS[lang];
    return (
      `${aurora(true)}${statusBar()}<div class="bd g16">${navHeader(L.wdRub)}` +
      `<span class="sub">${e(L.wdRubSub)}</span>` +
      pairCard(L, ['USDT', '111.12'], ['RUB', '10 000'], `<div class="pf"><span>${e(L.avail)}</span></div>`) +
      details([[e(L.rate), `<span class="rt">1 USDT = 90.00 ₽<span class="cd">0:20</span></span>`], [e(L.feesL), e(L.feesV)]]) +
      `<span class="wnote">${e(L.rateNoteR)}</span>` +
      `<div class="grp">${label(L.bank)}<div class="gl lg"><div class="lr"><i class="ri">${ic('landmark', 20, 1.75)}</i><span class="tt dim">${e(L.bankPh)}</span>${ic('chevronRight', 20, 1.75)}</div></div></div>` +
      `<div class="grp">${label(L.phoneL)}<div class="gl fld"><span class="dim">+7 900 123-45-67</span></div></div>` +
      `</div>${cta(W.createRequest)}${HOME_BAR}`
    );
  },
};

/** Fragments of the screens for the mini-widgets (components/mockups/widgets.ts). */
export const parts = { pairCard, details };
