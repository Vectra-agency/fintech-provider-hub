/**
 * Phone-screen copy that the white-label-wallet design needs on top of `SS` (content/screens.ts).
 * The wording follows the wallet app's own locales (white-label-wallet/frontend/src/locales).
 */
import type { Lang } from '@/lib/i18n';
import { pack as ZH } from './locales/zh';
import { pack as ES } from './locales/es';

export type WalletStrings = Record<
  | 'balanceLabel' | 'send' | 'pay' | 'promoBadge' | 'promoTitle1' | 'promoTitle2' | 'promoText' | 'assets' | 'allAssets'
  | 'depositTitle' | 'asset' | 'change' | 'balanceShort' | 'networkBadge' | 'copy' | 'share' | 'terms' | 'minimum'
  | 'crediting' | 'confirmations' | 'cardTopUp' | 'cardInfo' | 'showMore' | 'details' | 'cardType' | 'virtual'
  | 'signature' | 'paste' | 'scanQr' | 'createRequest' | 'continue',
  string
>;

export const WS = {
  en: {
    balanceLabel: 'Wallet balance',
    send: 'Send',
    pay: 'Pay',
    promoBadge: 'Fund protection',
    promoTitle1: 'Your wallet',
    promoTitle2: 'is protected',
    promoText: 'PIN code and biometrics',
    assets: 'Assets',
    allAssets: 'All assets',
    depositTitle: 'Deposit',
    asset: 'Asset',
    change: 'Change',
    balanceShort: 'Balance 612.45',
    networkBadge: 'TRC-20 network',
    copy: 'Copy',
    share: 'Share',
    terms: 'Terms',
    minimum: 'Minimum',
    crediting: 'Crediting',
    confirmations: '20 confirmations',
    cardTopUp: 'Top up',
    cardInfo: 'Card info',
    showMore: 'Show more',
    details: 'Details',
    cardType: 'Card type',
    virtual: 'Virtual',
    signature: 'Signature',
    paste: 'Paste',
    scanQr: 'Scan QR',
    createRequest: 'Create request',
    continue: 'Continue',
  },
  ru: {
    balanceLabel: 'Баланс кошелька',
    send: 'Отправить',
    pay: 'Оплатить',
    promoBadge: 'Защита средств',
    promoTitle1: 'Кошелёк',
    promoTitle2: 'под защитой',
    promoText: 'PIN-код и биометрия',
    assets: 'Активы',
    allAssets: 'Все активы',
    depositTitle: 'Пополнение',
    asset: 'Актив',
    change: 'Сменить',
    balanceShort: 'Баланс 612.45',
    networkBadge: 'Сеть TRC-20',
    copy: 'Копировать',
    share: 'Поделиться',
    terms: 'Условия',
    minimum: 'Минимум',
    crediting: 'Зачисление',
    confirmations: '20 подтверждений',
    cardTopUp: 'Депозит',
    cardInfo: 'О карте',
    showMore: 'Показать больше',
    details: 'Детали',
    cardType: 'Тип карты',
    virtual: 'Виртуальная',
    signature: 'Фирменный',
    paste: 'Вставить',
    scanQr: 'Сканировать QR',
    createRequest: 'Создать заявку',
    continue: 'Продолжить',
  },
  zh: ZH.wallet,
  es: ES.wallet,
} as const satisfies Record<Lang, WalletStrings>;
