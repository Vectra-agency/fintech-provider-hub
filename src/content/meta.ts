import type { Lang } from '@/lib/i18n';
import type { PageKey } from '@/lib/routes';
import { getDict } from './index';
import { pack as ZH } from './locales/zh';
import { pack as ES } from './locales/es';

/**
 * PRD §8 `metaDesc`. Every page has its own description written for search (≤ 160 chars,
 * `check:content` enforces it); the 404 falls back to dictionary text.
 */
export const META_DESC_OVERRIDES: Record<Lang, Partial<Record<PageKey, string>>> = {
  en: {
    home: 'Fintech APIs for crypto businesses: wallet, Visa and Mastercard cards, QR payments, Alipay payouts, on/off-ramp via SBP and AML. Plus turnkey white label.',
    wallet: 'Wallet Infrastructure API: custodial wallet on 5 networks, crypto cards on 3 BINs, QR payments, card top-ups via SBP and an admin panel.',
    cards: 'Card Issuing API: virtual and physical Visa and Mastercard cards in your design, Apple Pay and Google Pay, BINs from Singapore, the EU, the US and more.',
    qr: 'QR Payments API: QR payments in Russia and 19 other countries, built to plug into existing crypto wallets and finance apps.',
    payouts: 'International Payouts C2C API: Alipay and WeChat top-ups and USDT to CNY conversion for the users of your wallet or service.',
    ramp: 'Fiat On/Off-Ramp API: buy and sell crypto for rubles via SBP inside your product. Options depend on the program and legal requirements.',
    whitelabel: 'A turnkey fintech product under your brand: crypto wallet as a Telegram Mini App or PWA, cards, payments, VPN, referral program, admin panel.',
    build: 'Fintech solution calculator: choose your type of business and products, fine-tune the details and get an individual offer.',
    projects: 'A crypto wallet with virtual cards, built as a Telegram Mini App on our infrastructure: wallet on 5 networks, card issuing, SBP and Alipay payouts.',
    about: 'We build financial APIs and white-label products. We are not a bank or a card issuer: regulated services are provided by licensed partners.',
    contact: 'Message us on Telegram or send a request through the calculator: wallet, cards, QR payments, payouts, on/off-ramp, AML or white label.',
    terms: 'Terms of Service of FintechProviderHub Limited: use of the website and B2B technology services, third-party providers, liability and governing law.',
    privacy: 'How FintechProviderHub Limited collects, uses, shares and protects personal data, and how to exercise your rights over it.',
    amlPolicy: 'AML/CTF and sanctions compliance policy of FintechProviderHub Limited: risk-based due diligence, sanctions screening, reporting, records.',
    risk: 'Risks of fintech software, card programmes, digital assets and third-party integrations: providers, custody, fees, technology, regulation.',
    refund: 'Refunds and cancellations for fees paid to FintechProviderHub Limited: setup and development fees, recurring charges, provider charges.',
    cookies: 'Cookies and browser storage on fintechproviderhub.com: the categories, the consent rules and the technologies this website actually uses.',
  },
  ru: {
    home: 'Финансовые API для крипто- и финтех-бизнеса: кошелёк, карты Visa и Mastercard, QR-платежи, выплаты в Alipay, on/off-ramp через СБП, AML и white label.',
    wallet: 'Wallet Infrastructure API: кастодиальный кошелёк в 5 сетях, криптокарты на 3 BIN, оплата по QR, пополнение карт через СБП и панель управления.',
    cards: 'Card Issuing API: виртуальные и физические карты Visa и Mastercard с вашим дизайном, Apple Pay и Google Pay, BIN Сингапура, ЕС, США и других стран.',
    qr: 'QR Payments API: оплата по QR в России и в 19 зарубежных странах. Встраивается в действующие криптокошельки и финансовые приложения.',
    payouts: 'International Payouts C2C API: пополнение Alipay и WeChat и конвертация USDT в юани для пользователей вашего кошелька или сервиса.',
    ramp: 'Fiat On/Off-Ramp API: покупка и продажа криптовалюты за рубли через СБП в вашем продукте. Варианты зависят от программы и требований закона.',
    whitelabel: 'Финтех-продукт под вашим брендом под ключ: криптокошелёк в Telegram Mini App или PWA, карты, платежи, VPN, рефералы, панель управления.',
    build: 'Калькулятор финтех-решения: выберите тип бизнеса и продукты, уточните параметры и получите индивидуальное предложение.',
    projects: 'Криптокошелёк с виртуальными картами в Telegram Mini App на нашей инфраструктуре: кошелёк в 5 сетях, выпуск карт, вывод по СБП и в Alipay.',
    about: 'Разрабатываем финансовые API и white-label продукты. Мы не банк и не эмитент карт: регулируемые услуги оказывают лицензированные партнёры.',
    contact: 'Напишите нам в Telegram или отправьте заявку через калькулятор: кошелёк, карты, QR-платежи, выплаты, on/off-ramp, AML или white label.',
    terms: 'Условия использования FintechProviderHub Limited: сайт и B2B-технологические услуги, сторонние провайдеры, ответственность, применимое право.',
    privacy: 'Как FintechProviderHub Limited собирает, использует, передаёт и защищает персональные данные и как воспользоваться своими правами.',
    amlPolicy: 'Политика ПОД/ФТ и соблюдения санкций FintechProviderHub Limited: риск-ориентированная проверка, санкционный скрининг, отчётность.',
    risk: 'Риски финтех-ПО, карточных программ, цифровых активов и интеграций: провайдеры, хранение активов, комиссии, технологии, регулирование.',
    refund: 'Возвраты и отмена по платежам FintechProviderHub Limited: подключение и разработка, регулярные платежи, комиссии провайдеров.',
    cookies: 'Cookie и хранение данных в браузере на fintechproviderhub.com: категории, правила согласия и технологии, которые сайт использует.',
  },
  zh: ZH.metaDesc,
  es: ES.metaDesc,
};

export const META_DESC_MAX = 160;

export function metaDesc(lang: Lang, page: PageKey | '404'): string {
  const d = getDict(lang);
  if (page !== '404' && META_DESC_OVERRIDES[lang][page]) return META_DESC_OVERRIDES[lang][page]!;
  switch (page) {
    case 'home':
      return d.home.sub;
    case '404':
      return d.pages['404'].sub;
    case 'terms':
    case 'privacy':
    case 'amlPolicy':
    case 'risk':
    case 'refund':
    case 'cookies':
      return d.footer.tag; // legal pages have their own descriptions above; this is the fallback
    default:
      return d.pages[page].sub;
  }
}
