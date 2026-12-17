/**
 * Product portfolio and calculator data shared by the site and the lead handler (src/server/lead.ts, served as api/lead.ts).
 * Self-contained on purpose: no `@/` imports, so the Vercel Function (api/lead.ts) and scripts can import it by relative path.
 *
 * Product page copy lives in en.ts / ru.ts; here only what the calculator and the request need:
 * ids, names, business types, recommendations, option groups, volume ranges, validation and the request text.
 */

/** The site's languages (lib/i18n.ts LANGS), repeated here because this file takes no `@/` imports. */
export const CALC_LANGS = ['en', 'ru', 'zh', 'es'] as const;
export type CalcLang = (typeof CALC_LANGS)[number];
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
  zh: {
    cryptoWallet: '加密钱包',
    exchanger: '兑换服务商',
    vpn: 'VPN 服务',
    blogger: '博主',
    cardProvider: '卡服务商',
    exchange: '加密货币交易所',
    startup: '金融科技初创公司',
    other: '其他业务',
  },
  es: {
    cryptoWallet: 'Billetera cripto',
    exchanger: 'Casa de cambio cripto',
    vpn: 'Servicio VPN',
    blogger: 'Blogger',
    cardProvider: 'Proveedor de tarjetas',
    exchange: 'Exchange de criptomonedas',
    startup: 'Startup fintech',
    other: 'Otro negocio',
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

/** A choice: its label in every language; names that stay as they are (Visa, eSIM) need only `en`. */
const c = (id: string, en: string, ru = en, zh = en, es = en) => ({ id, label: { en, ru, zh, es } });

/** Step 3 of the calculator: what the client can specify for each product. All optional. */
export const OPTIONS: Record<ProductId, readonly OptionGroup[]> = {
  wallet: [
    {
      id: 'first',
      label: { en: 'What to launch first', ru: 'Что запустить в первую очередь', zh: '优先上线的功能', es: 'Qué lanzar primero' },
      multi: true,
      choices: [
        c('wallet', 'Custodial wallet', 'Кастодиальный кошелёк', '托管钱包', 'Billetera custodial'),
        c('cards', 'Crypto cards', 'Криптокарты', '加密卡', 'Tarjetas cripto'),
        c('qr', 'QR payments', 'Оплата по QR', '扫码支付', 'Pagos con QR'),
        c('sbp', 'Card top-ups via SBP', 'Пополнение карт через СБП', '通过 SBP 为卡充值', 'Recargas de tarjetas vía SBP'),
        c('china', 'Alipay and WeChat top-ups', 'Пополнение Alipay и WeChat', 'Alipay 和 WeChat 充值', 'Recargas de Alipay y WeChat'),
        c('esim', 'eSIM'),
      ],
    },
    {
      id: 'ui',
      label: { en: 'User interface', ru: 'Интерфейс для пользователей', zh: '用户界面', es: 'Interfaz para usuarios' },
      multi: false,
      choices: [
        c('own', 'We have our own app and need the API', 'Есть своё приложение, нужен API', '我们有自己的应用，需要 API', 'Tenemos nuestra app y necesitamos la API'),
        c('need', 'We need an app as well', 'Нужно и приложение', '我们也需要应用', 'También necesitamos la app'),
      ],
    },
  ],
  cards: [
    {
      id: 'type',
      label: { en: 'Card type', ru: 'Тип карт', zh: '卡类型', es: 'Tipo de tarjeta' },
      multi: true,
      choices: [c('virtual', 'Virtual', 'Виртуальные', '虚拟卡', 'Virtuales'), c('physical', 'Physical', 'Физические', '实体卡', 'Físicas')],
    },
    {
      id: 'scheme',
      label: { en: 'Card network', ru: 'Платёжная система', zh: '卡组织', es: 'Red de tarjetas' },
      multi: true,
      choices: [c('visa', 'Visa'), c('mc', 'Mastercard')],
    },
    {
      id: 'bin',
      label: { en: 'BIN', ru: 'BIN', zh: 'BIN', es: 'BIN' },
      multi: true,
      choices: [
        c('sg', 'Singapore', 'Сингапур', '新加坡', 'Singapur'),
        c('hk', 'Hong Kong', 'Гонконг', '香港', 'Hong Kong'),
        c('eu', 'EU', 'ЕС', '欧盟', 'UE'),
        c('us', 'US', 'США', '美国', 'EE. UU.'),
        c('other', 'Other', 'Другие', '其他', 'Otros'),
      ],
    },
    {
      id: 'use',
      label: { en: 'What the cards are for', ru: 'Для чего карты', zh: '卡的用途', es: 'Para qué son las tarjetas' },
      multi: true,
      choices: [
        c('subs', 'Subscriptions and services', 'Подписки и сервисы', '订阅和服务', 'Suscripciones y servicios'),
        c('ads', 'Advertising', 'Реклама', '广告投放', 'Publicidad'),
        c('shop', 'Online shopping', 'Покупки онлайн', '网上购物', 'Compras en línea'),
        c('travel', 'Travel', 'Путешествия', '旅行', 'Viajes'),
      ],
    },
    {
      id: 'extra',
      label: { en: 'Extras', ru: 'Дополнительно', zh: '附加功能', es: 'Extras' },
      multi: true,
      choices: [c('design', 'Own card design', 'Свой дизайн карт', '自定义卡面', 'Diseño propio de tarjeta'), c('pay', 'Apple Pay / Google Pay')],
    },
    {
      id: 'fee',
      label: { en: 'Setup fee', ru: 'Setup Fee', zh: '开通费', es: 'Tarifa de alta' },
      multi: false,
      choices: [
        c('with', 'With a setup fee', 'С Setup Fee', '收取开通费', 'Con tarifa de alta'),
        c('without', 'Without a setup fee', 'Без Setup Fee', '不收开通费', 'Sin tarifa de alta'),
        c('unsure', 'Not sure yet', 'Пока не знаю', '尚未确定', 'Aún no lo sé'),
      ],
    },
  ],
  qr: [
    {
      id: 'markets',
      label: { en: 'Markets', ru: 'Рынки', zh: '市场', es: 'Mercados' },
      multi: true,
      choices: [c('ru', 'Russia', 'Россия', '俄罗斯', 'Rusia'), c('intl', 'International (19 countries)', 'Международные (19 стран)', '国际（19 个国家）', 'Internacional (19 países)')],
    },
    {
      id: 'into',
      label: { en: 'Where it goes', ru: 'Куда встраиваем', zh: '接入位置', es: 'Dónde se integra' },
      multi: false,
      choices: [
        c('wallet', 'Crypto wallet', 'Криптокошелёк', '加密钱包', 'Billetera cripto'),
        c('app', 'Finance app', 'Финансовое приложение', '金融应用', 'App financiera'),
        c('other', 'Another product', 'Другой продукт', '其他产品', 'Otro producto'),
      ],
    },
  ],
  payouts: [
    {
      id: 'dir',
      label: { en: 'Directions', ru: 'Направления', zh: '业务方向', es: 'Destinos' },
      multi: true,
      choices: [
        c('alipay', 'Alipay top-ups', 'Пополнение Alipay', 'Alipay 充值', 'Recargas de Alipay'),
        c('wechat', 'WeChat top-ups', 'Пополнение WeChat', 'WeChat 充值', 'Recargas de WeChat'),
        c('cny', 'USDT to CNY', 'Конвертация USDT в CNY', 'USDT 兑换人民币', 'USDT a CNY'),
      ],
    },
  ],
  ramp: [
    {
      id: 'ops',
      label: { en: 'Operations', ru: 'Операции', zh: '业务', es: 'Operaciones' },
      multi: true,
      choices: [
        c('buy', 'Buy crypto via SBP', 'Покупка криптовалюты через СБП', '通过 SBP 购买加密货币', 'Compra de cripto vía SBP'),
        c('sell', 'Sell crypto via SBP', 'Продажа криптовалюты через СБП', '通过 SBP 出售加密货币', 'Venta de cripto vía SBP'),
      ],
    },
  ],
  aml: [
    {
      id: 'checks',
      label: { en: 'Checks', ru: 'Проверки', zh: '检查项', es: 'Verificaciones' },
      multi: true,
      choices: [
        c('wallets', 'Crypto wallets', 'Криптокошельки', '加密钱包', 'Billeteras cripto'),
        c('tx', 'Transactions', 'Транзакции', '交易', 'Transacciones'),
        c('risk', 'Digital asset risk scoring', 'Оценка рисков цифровых активов', '数字资产风险评分', 'Puntuación de riesgo de activos digitales'),
      ],
    },
  ],
  whitelabel: [
    {
      id: 'platform',
      label: { en: 'Platform', ru: 'Платформа', zh: '平台', es: 'Plataforma' },
      multi: true,
      choices: [c('tma', 'Telegram Mini App'), c('pwa', 'PWA')],
    },
    {
      id: 'modules',
      label: { en: 'Modules', ru: 'Модули', zh: '模块', es: 'Módulos' },
      multi: true,
      choices: [
        c('cards', 'Cards and payment integrations', 'Карты и платёжные интеграции', '卡和支付集成', 'Tarjetas e integraciones de pago'),
        c('vpn', 'VPN service', 'VPN-сервис', 'VPN 服务', 'Servicio VPN'),
        c('ref', 'Referral program', 'Реферальная программа', '推荐奖励计划', 'Programa de referidos'),
      ],
    },
  ],
};

/** Planned monthly volume; the request stores the index. */
export const VOLUMES: Record<CalcLang, readonly string[]> = {
  en: ['Not launched yet', 'Up to $100k', '$100k–1M', '$1–5M', '$5–20M', 'Over $20M'],
  ru: ['Ещё не запустились', 'До $100 тыс.', '$100 тыс. – 1 млн', '$1–5 млн', '$5–20 млн', 'Более $20 млн'],
  zh: ['尚未上线', '10 万美元以下', '10 万–100 万美元', '100 万–500 万美元', '500 万–2,000 万美元', '2,000 万美元以上'],
  es: ['Aún no lanzado', 'Hasta $100k', '$100k–1M', '$1–5M', '$5–20M', 'Más de $20M'],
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
  zh: {
    title: '来自 Fintech Provider Hub 网站的申请',
    business: '业务',
    products: '方案',
    project: '项目',
    volume: '月交易量',
    contact: '联系方式',
    comment: '需求',
    page: '页面',
  },
  es: {
    title: 'Solicitud desde el sitio de Fintech Provider Hub',
    business: 'Negocio',
    products: 'Soluciones',
    project: 'Proyecto',
    volume: 'Volumen mensual',
    contact: 'Contacto',
    comment: 'Requisitos',
    page: 'Página',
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
  const lang: CalcLang = oneOf(CALC_LANGS, input.lang) ? input.lang : 'en';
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
