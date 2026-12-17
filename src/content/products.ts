/**
 * Product portfolio and calculator data shared by the site and the lead handler (src/server/lead.ts, served as api/lead.ts).
 * Self-contained on purpose: no `@/` imports, so the Vercel Function (api/lead.ts) and scripts can import it by relative path.
 *
 * Product page copy lives in en.ts / ru.ts; here only what the calculator and the request need:
 * ids, names, business types, recommendations, option groups, volume ranges, validation and the request text.
 */

export type CalcLang = 'en' | 'ru';
type T = Record<CalcLang, string>;

export const PRODUCT_IDS = ['wallet', 'cards', 'qr', 'payouts', 'ramp', 'aml', 'whitelabel'] as const;
export type ProductId = (typeof PRODUCT_IDS)[number];

/** Product names are the same in both languages. */
export const PRODUCT_NAMES: Record<ProductId, string> = {
  wallet: 'Wallet Infrastructure API',
  cards: 'Card Issuing API',
  qr: 'QR Payments API',
  payouts: 'International Payouts C2C API',
  ramp: 'Fiat On/Off-Ramp API',
  aml: 'AML API',
  whitelabel: 'White Label Fintech Solutions',
};

export const BUSINESS_IDS = ['cryptoWallet', 'exchanger', 'vpn', 'blogger', 'cardProvider', 'exchange', 'startup', 'other'] as const;
export type BusinessId = (typeof BUSINESS_IDS)[number];

export const BUSINESS_LABELS: Record<CalcLang, Record<BusinessId, string>> = {
  en: {
    cryptoWallet: 'Crypto wallet',
    exchanger: 'Exchange service',
    vpn: 'VPN service',
    blogger: 'Blogger',
    cardProvider: 'Card provider',
    exchange: 'Crypto exchange',
    startup: 'Fintech startup',
    other: 'Other business',
  },
  ru: {
    cryptoWallet: 'Криптокошелёк',
    exchanger: 'Обменник',
    vpn: 'VPN-сервис',
    blogger: 'Блогер',
    cardProvider: 'Карточный провайдер',
    exchange: 'Криптобиржа',
    startup: 'Финтех-стартап',
    other: 'Другой бизнес',
  },
};

/** Products the calculator ticks for each type of business (from the audience cases). */
export const RECOMMENDED: Record<BusinessId, readonly ProductId[]> = {
  cryptoWallet: ['cards', 'qr', 'payouts'],
  exchanger: ['cards', 'ramp', 'aml'],
  vpn: ['cards', 'whitelabel'],
  blogger: ['whitelabel', 'cards'],
  cardProvider: ['cards', 'qr'],
  exchange: ['ramp', 'cards', 'aml'],
  startup: ['wallet', 'whitelabel'],
  other: [],
};

export type OptionGroup = {
  id: string;
  label: T;
  /** several choices (checkboxes) or one (radios) */
  multi: boolean;
  choices: readonly { id: string; label: T }[];
};

const c = (id: string, en: string, ru = en) => ({ id, label: { en, ru } });

/** Step 3 of the calculator: what the client can specify for each product. All optional. */
export const OPTIONS: Record<ProductId, readonly OptionGroup[]> = {
  wallet: [
    {
      id: 'first',
      label: { en: 'What to launch first', ru: 'Что запустить в первую очередь' },
      multi: true,
      choices: [
        c('wallet', 'Custodial wallet', 'Кастодиальный кошелёк'),
        c('cards', 'Crypto cards', 'Криптокарты'),
        c('qr', 'QR payments', 'Оплата по QR'),
        c('sbp', 'Card top-ups via SBP', 'Пополнение карт через СБП'),
        c('china', 'Alipay and WeChat top-ups', 'Пополнение Alipay и WeChat'),
        c('esim', 'eSIM'),
      ],
    },
    {
      id: 'ui',
      label: { en: 'User interface', ru: 'Интерфейс для пользователей' },
      multi: false,
      choices: [
        c('own', 'We have our own app and need the API', 'Есть своё приложение, нужен API'),
        c('need', 'We need an app as well', 'Нужно и приложение'),
      ],
    },
  ],
  cards: [
    {
      id: 'type',
      label: { en: 'Card type', ru: 'Тип карт' },
      multi: true,
      choices: [c('virtual', 'Virtual', 'Виртуальные'), c('physical', 'Physical', 'Физические')],
    },
    {
      id: 'scheme',
      label: { en: 'Card network', ru: 'Платёжная система' },
      multi: true,
      choices: [c('visa', 'Visa'), c('mc', 'Mastercard')],
    },
    {
      id: 'bin',
      label: { en: 'BIN', ru: 'BIN' },
      multi: true,
      choices: [
        c('sg', 'Singapore', 'Сингапур'),
        c('hk', 'Hong Kong', 'Гонконг'),
        c('eu', 'EU', 'ЕС'),
        c('us', 'US', 'США'),
        c('other', 'Other', 'Другие'),
      ],
    },
    {
      id: 'use',
      label: { en: 'What the cards are for', ru: 'Для чего карты' },
      multi: true,
      choices: [
        c('subs', 'Subscriptions and services', 'Подписки и сервисы'),
        c('ads', 'Advertising', 'Реклама'),
        c('shop', 'Online shopping', 'Покупки онлайн'),
        c('travel', 'Travel', 'Путешествия'),
      ],
    },
    {
      id: 'extra',
      label: { en: 'Extras', ru: 'Дополнительно' },
      multi: true,
      choices: [c('design', 'Own card design', 'Свой дизайн карт'), c('pay', 'Apple Pay / Google Pay')],
    },
    {
      id: 'fee',
      label: { en: 'Setup fee', ru: 'Setup Fee' },
      multi: false,
      choices: [
        c('with', 'With a setup fee', 'С Setup Fee'),
        c('without', 'Without a setup fee', 'Без Setup Fee'),
        c('unsure', 'Not sure yet', 'Пока не знаю'),
      ],
    },
  ],
  qr: [
    {
      id: 'markets',
      label: { en: 'Markets', ru: 'Рынки' },
      multi: true,
      choices: [c('ru', 'Russia', 'Россия'), c('intl', 'International (19 countries)', 'Международные (19 стран)')],
    },
    {
      id: 'into',
      label: { en: 'Where it goes', ru: 'Куда встраиваем' },
      multi: false,
      choices: [
        c('wallet', 'Crypto wallet', 'Криптокошелёк'),
        c('app', 'Finance app', 'Финансовое приложение'),
        c('other', 'Another product', 'Другой продукт'),
      ],
    },
  ],
  payouts: [
    {
      id: 'dir',
      label: { en: 'Directions', ru: 'Направления' },
      multi: true,
      choices: [
        c('alipay', 'Alipay top-ups', 'Пополнение Alipay'),
        c('wechat', 'WeChat top-ups', 'Пополнение WeChat'),
        c('cny', 'USDT to CNY', 'Конвертация USDT в CNY'),
      ],
    },
  ],
  ramp: [
    {
      id: 'ops',
      label: { en: 'Operations', ru: 'Операции' },
      multi: true,
      choices: [
        c('buy', 'Buy crypto via SBP', 'Покупка криптовалюты через СБП'),
        c('sell', 'Sell crypto via SBP', 'Продажа криптовалюты через СБП'),
      ],
    },
  ],
  aml: [
    {
      id: 'checks',
      label: { en: 'Checks', ru: 'Проверки' },
      multi: true,
      choices: [
        c('wallets', 'Crypto wallets', 'Криптокошельки'),
        c('tx', 'Transactions', 'Транзакции'),
        c('risk', 'Digital asset risk scoring', 'Оценка рисков цифровых активов'),
      ],
    },
  ],
  whitelabel: [
    {
      id: 'platform',
      label: { en: 'Platform', ru: 'Платформа' },
      multi: true,
      choices: [c('tma', 'Telegram Mini App'), c('pwa', 'PWA')],
    },
    {
      id: 'modules',
      label: { en: 'Modules', ru: 'Модули' },
      multi: true,
      choices: [
        c('cards', 'Cards and payment integrations', 'Карты и платёжные интеграции'),
        c('vpn', 'VPN service', 'VPN-сервис'),
        c('ref', 'Referral program', 'Реферальная программа'),
      ],
    },
  ],
};

/** Planned monthly volume; the request stores the index. */
export const VOLUMES: Record<CalcLang, readonly string[]> = {
  en: ['Not launched yet', 'Up to $100k', '$100k–1M', '$1–5M', '$5–20M', 'Over $20M'],
  ru: ['Ещё не запустились', 'До $100 тыс.', '$100 тыс. – 1 млн', '$1–5 млн', '$5–20 млн', 'Более $20 млн'],
};

const LEAD_TEXT: Record<CalcLang, Record<'title' | 'business' | 'products' | 'project' | 'volume' | 'contact' | 'comment' | 'page', string>> = {
  en: {
    title: 'Request from the Fintech Provider Hub website',
    business: 'Business',
    products: 'Solutions',
    project: 'Project',
    volume: 'Monthly volume',
    contact: 'Contact',
    comment: 'Requirements',
    page: 'Page',
  },
  ru: {
    title: 'Заявка с сайта Fintech Provider Hub',
    business: 'Бизнес',
    products: 'Решения',
    project: 'Проект',
    volume: 'Оборот в месяц',
    contact: 'Контакт',
    comment: 'Требования',
    page: 'Страница',
  },
};

export type LeadProduct = { id: ProductId; options: Record<string, string[]> };
export type LeadRequest = {
  lang: CalcLang;
  /** path of the page the request was sent from, for attribution */
  page: string;
  business: BusinessId;
  products: LeadProduct[];
  project: string;
  /** index in VOLUMES, -1 = not given */
  volume: number;
  contact: string;
  comment: string;
};

export const LEAD_LIMITS = { project: 200, contact: 120, comment: 2000 } as const;

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const oneOf = <V extends string>(list: readonly V[], v: unknown): v is V => typeof v === 'string' && (list as readonly string[]).includes(v);
/** one line: no control characters, collapsed whitespace */
const line = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '';
/** multi-line text: keeps line breaks, drops other control characters */
const text = (v: unknown, max: number) =>
  typeof v === 'string'
    ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max)
    : '';

/**
 * Validates an untrusted request body. Unknown products, groups and choices are dropped; returns null
 * when the request can't be used (no contact, unknown business, no products).
 */
export function parseLead(input: unknown): LeadRequest | null {
  if (!isObj(input)) return null;
  const lang: CalcLang = input.lang === 'ru' ? 'ru' : 'en';
  if (!oneOf(BUSINESS_IDS, input.business)) return null;
  const contact = line(input.contact, LEAD_LIMITS.contact);
  if (!contact) return null;

  const seen = new Set<ProductId>();
  const products: LeadProduct[] = [];
  for (const p of Array.isArray(input.products) ? input.products.slice(0, PRODUCT_IDS.length) : []) {
    if (!isObj(p) || !oneOf(PRODUCT_IDS, p.id) || seen.has(p.id)) continue;
    seen.add(p.id);
    const options: Record<string, string[]> = {};
    const raw = isObj(p.options) ? p.options : {};
    for (const g of OPTIONS[p.id]) {
      const picked = raw[g.id];
      if (!Array.isArray(picked)) continue;
      const ids = g.choices.map((ch) => ch.id).filter((id) => picked.includes(id));
      if (ids.length) options[g.id] = g.multi ? ids : ids.slice(0, 1);
    }
    products.push({ id: p.id, options });
  }
  if (!products.length) return null;
  products.sort((a, b) => PRODUCT_IDS.indexOf(a.id) - PRODUCT_IDS.indexOf(b.id));

  const volume = typeof input.volume === 'number' && Number.isInteger(input.volume) && input.volume >= 0 && input.volume < VOLUMES.en.length ? input.volume : -1;
  const page = typeof input.page === 'string' && /^\/[a-z0-9\-/]{0,60}$/.test(input.page) ? input.page : '';

  return {
    lang,
    page,
    business: input.business,
    products,
    project: line(input.project, LEAD_LIMITS.project),
    volume,
    contact,
    comment: text(input.comment, LEAD_LIMITS.comment),
  };
}

/**
 * Plain-text request. The site uses it for the copy-to-Telegram fallback (in the visitor's language);
 * the function sends it to the team chat in Russian with the page and site language appended.
 */
export function formatLead(r: LeadRequest, lang: CalcLang, withMeta = false): string {
  const L = LEAD_TEXT[lang];
  const out = [L.title, '', `${L.business}: ${BUSINESS_LABELS[lang][r.business]}`, '', `${L.products}:`];
  for (const p of r.products) {
    out.push(`• ${PRODUCT_NAMES[p.id]}`);
    for (const g of OPTIONS[p.id]) {
      const ids = p.options[g.id];
      if (!ids?.length) continue;
      const labels = g.choices.filter((ch) => ids.includes(ch.id)).map((ch) => ch.label[lang]);
      out.push(`   ${g.label[lang]}: ${labels.join(', ')}`);
    }
  }
  out.push('');
  if (r.project) out.push(`${L.project}: ${r.project}`);
  if (r.volume >= 0) out.push(`${L.volume}: ${VOLUMES[lang][r.volume]}`);
  out.push(`${L.contact}: ${r.contact}`);
  if (r.comment) out.push(`${L.comment}: ${r.comment}`);
  if (withMeta) out.push('', `${L.page}: ${r.page || '—'} · ${r.lang.toUpperCase()}`);
  return out.join('\n');
}
