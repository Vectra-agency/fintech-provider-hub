/**
 * Shape of the site copy. Explicit (not `typeof en`) because EN and RU may legitimately differ
 * in list lengths. Both dictionaries are checked with `satisfies Dict`.
 */
import type { HeadingText } from '@/components/ui/TwoPartHeading';
import type { BusinessId, ProductId } from './products';
import type { PageKey } from '@/lib/routes';

export type { BusinessId, ProductId } from './products';
export type ScreenKey = 'wallet' | 'deposit' | 'issue' | 'setup' | 'cards' | 'freeze' | 'wdUsdt' | 'wdAlipay' | 'wdRub';
export type BrandKey = 'ember' | 'ocean' | 'mint' | 'iris';

type Str = string;
type List = readonly Str[];
export type Pair = readonly [Str, Str];
type Pairs = readonly Pair[];
type Screens = readonly ScreenKey[];

type PageHero = { eyebrow: Str; h1: Str; sub: Str };

/** Every product page: hero, "what's included" cards, who it fits, terms. */
type ProductPage = PageHero & {
  cta: Str;
  incH: Str;
  inc: Pairs;
  fitH: Str;
  fit: List;
  termsH: Str;
  terms: Str;
};

/** Page titles: every page of routes.ts PAGES, plus the 404. */
export type MetaKey = PageKey | '404';

export interface Dict {
  screens: Record<ScreenKey, Str>;
  meta: Record<MetaKey, Str>;
  nav: Record<'solutions' | 'cases' | 'projects' | 'about' | 'contact' | 'build' | 'menu' | 'close' | 'skip', Str>;
  /** the product portfolio, in portfolio order */
  sol: readonly { id: ProductId; name: Str; short: Str; pts: List; terms: Str }[];
  home: {
    eyebrow: Str;
    h1: HeadingText;
    sub: Str;
    cta1: Str;
    cta2: Str;
    tryBrand: Str;
    brands: Record<BrandKey, Str>;
    specs: Pairs;
    show: {
      h2: HeadingText;
      sub: Str;
      tabs: readonly { id: 'wallet' | 'issue' | 'manage' | 'pay'; label: Str; title: Str; pts: List; phones: Screens }[];
    };
    solutions: { h2: Str; sub: Str; more: Str };
    cases: { h2: Str; sub: Str; items: readonly { id: BusinessId; title: Str; text: Str }[]; fits: Str; cta: Str };
    how: { h2: Str; steps: Pairs };
    managed: { h2: HeadingText; sub: Str; cols: readonly (readonly [Str, List])[]; adminT: Str; adminD: Str };
    projects: { h2: Str; kicker: Str; title: Str; desc: Str; tags: List; note: Str; cta: Str };
    about: { h2: Str; p: Str; facts: Pairs; more: Str };
  };
  /** Calculator (configurator) UI. `{n}`, `{t}`, `{b}` are filled in by the component. */
  calc: {
    h2: HeadingText;
    sub: Str;
    steps: List;
    stepOf: Str;
    q1: Str;
    q2: Str;
    recHint: Str;
    otherHint: Str;
    fit: Str;
    q3: Str;
    q3sub: Str;
    included: Str;
    q4: Str;
    summary: Str;
    project: Str;
    projectPh: Str;
    volume: Str;
    volumePh: Str;
    contact: Str;
    contactPh: Str;
    contactReq: Str;
    comment: Str;
    commentPh: Str;
    next: Str;
    back: Str;
    send: Str;
    sending: Str;
    needBusiness: Str;
    needProduct: Str;
    consentPre: Str;
    consentLink: Str;
    sentH: Str;
    sentP: Str;
    again: Str;
    manualH: Str;
    manualP: Str;
    edit: Str;
    copy: Str;
    copied: Str;
    copyFail: Str;
    open: Str;
    direct: Str;
  };
  pages: {
    wallet: ProductPage & {
      phones: Screens;
      inclH: Str;
      incl: List;
      inclP: Str;
      adminH: Str;
      adminP: Str;
      stepsH: Str;
    };
    cards: ProductPage & {
      phones: Screens;
      binH: Str;
      binP: Str;
      bins: List;
      apiH: Str;
      api: List;
      mgmtH: Str;
      mgmtPhones: Screens;
      useH: Str;
      uses: List;
      reqH: Str;
      req: List;
      disc: Str;
    };
    qr: ProductPage & { flowH: Str; flow: Pairs };
    payouts: ProductPage & { phones: Screens; flowH: Str; flow: Pairs };
    ramp: ProductPage & { phones: Screens; flowH: Str; flow: Pairs };
    whitelabel: ProductPage & {
      phones: Screens;
      brandH: Str;
      brandP: Str;
      brandPts: List;
      adminH: Str;
      adminP: Str;
      procH: Str;
      proc: Pairs;
      example: Str;
    };
    build: PageHero;
    projects: PageHero & { groups: readonly (readonly [Str, Str, Screens])[]; note: Str };
    about: PageHero & { doH: Str; dos: Pairs; notH: Str; notP: Str; forH: Str; fors: List; coH: Str; co: Pairs };
    contact: PageHero;
    '404': { h1: Str; sub: Str; cta: Str };
  };
  footer: { tag: Str; disc: Str; company: Str; legal: Str; rights: Str };
}

/** Phone-screen copy (`SS`). */
export type ScreenStrings = Record<
  | 'close' | 'back' | 'topup' | 'topupSub' | 'withdraw' | 'withdrawSub' | 'inWallet' | 'onCards' | 'history' | 'all' | 'allOps'
  | 'walletTab' | 'today' | 'yesterday' | 'h1n' | 'h1d' | 'h2n' | 'h2d' | 'h2a' | 'h3n' | 'h3d' | 'h4n' | 'h4d' | 'h5n' | 'h5d'
  | 'payQr' | 'depTitle' | 'depSub' | 'network' | 'addrNote' | 'share' | 'newCard' | 'canIssue' | 'virt' | 'instant' | 'virtDesc'
  | 'v1' | 'v2' | 'v3' | 'issueFee' | 'monthly' | 'yourPrice' | 'issueBtn' | 'phys' | 'soon' | 'physDesc' | 'notify' | 'setupSub'
  | 'balance' | 'design' | 'graphite' | 'flame' | 'sunset' | 'cardName' | 'travel' | 'onlyYou' | 'fromWallet' | 'swipeIssue'
  | 'myCards' | 'subs' | 'of3' | 'main' | 'topupC' | 'freeze' | 'details' | 'ops' | 'o1' | 'o1d' | 'o2' | 'o2d' | 'o3' | 'o3d'
  | 'o4' | 'o4d' | 'declined' | 'nWallet' | 'nCards' | 'nServices' | 'frzQ' | 'frzD' | 'cancel' | 'wdUsdt' | 'wdUsdtSub'
  | 'recipient' | 'amount' | 'max' | 'avail' | 'netFee' | 'netFeeV' | 'code2fa' | 'code2faPh' | 'pasteB' | 'confirm' | 'wdAli'
  | 'wdAliSub' | 'youSend' | 'youGet' | 'all2' | 'rate' | 'fee' | 'feeV' | 'rateNote' | 'recip' | 'accData' | 'qrCode' | 'accNo'
  | 'wdAliBtn' | 'wdAliBtnS'
  | 'wdRub' | 'wdRubSub' | 'bank' | 'bankPh' | 'phoneL' | 'feesL' | 'feesV' | 'rateNoteR' | 'swipeReq',
  string
>;

/** Admin mockup copy (`ADM`). */
export interface AdminStrings {
  url: Str;
  brand: Str;
  nav: List;
  h: Str;
  search: Str;
  k: Pairs;
  th: List;
  kyc: Record<'ok' | 'wait' | 'na', Str>;
  tk: Str;
  m1: Str;
  m2: Str;
  t1: Str;
  t2: Str;
  reply: Str;
  send: Str;
  resolve: Str;
  ago: List;
}

/** UI strings not in the prototype (`ADDED`, content/added-strings.ts). */
export interface AddedStrings {
  landmarks: { main: Str; mobile: Str; language: Str };
  hero: { label: Str };
  legal: {
    /** null on the English pages (the original); elsewhere: "Translation … the [English version] prevails." */
    translation: { before: Str; link: Str; after: Str } | null;
    cookies: {
      h: Str;
      intro: Str;
      cols: readonly [Str, Str, Str, Str];
      brand: readonly [Str, Str, Str];
      noAnalytics: Str;
      /** contains {provider} */
      analytics: Str;
      consent: Str;
    };
  };
}

/**
 * What a language needs besides its Dict. EN and RU keep these inline in the per-object files
 * (screens.ts, wallet-strings.ts, admin.ts, added-strings.ts, meta.ts); later languages bring one pack
 * (content/locales/<lang>.ts).
 */
export interface LocalePack {
  /** phone screens, SS */
  screens: ScreenStrings;
  /** wallet-design screen copy, WS */
  wallet: import('./wallet-strings').WalletStrings;
  /** admin panel mockup, ADM */
  admin: AdminStrings;
  added: AddedStrings;
  /** meta descriptions (≤ 160 chars) of every page except the 404 */
  metaDesc: Record<PageKey, Str>;
}

