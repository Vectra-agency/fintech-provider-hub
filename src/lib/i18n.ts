/** Site languages. English is the default at the root; the others live under /<code>/ (routes.ts LANG_PREFIX). */
export const LANGS = ['en', 'ru', 'zh', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const isLang = (v: unknown): v is Lang => typeof v === 'string' && (LANGS as readonly string[]).includes(v);

/** BCP-47 for <html lang> and hreflang. Chinese is Simplified. */
export const HTML_LANG: Record<Lang, string> = { en: 'en', ru: 'ru', zh: 'zh-Hans', es: 'es' };

/** og:locale */
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', ru: 'ru_RU', zh: 'zh_CN', es: 'es_ES' };

/** The language select: each language named in itself; the short code shows in the closed select. */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', ru: 'Русский', zh: '中文', es: 'Español' };
export const LANG_CODES: Record<Lang, string> = { en: 'EN', ru: 'RU', zh: '中文', es: 'ES' };

/** Punctuation glued around inline links and labels: Chinese takes full-width marks and no spaces. */
export const PUNCT: Record<Lang, { colon: string; stop: string; gap: string }> = {
  en: { colon: ': ', stop: '.', gap: ' ' },
  ru: { colon: ': ', stop: '.', gap: ' ' },
  zh: { colon: '：', stop: '。', gap: '' },
  es: { colon: ': ', stop: '.', gap: ' ' },
};

/** Only constant for the Telegram handle (PRD §8). */
export const TG_HANDLE = 'fintechprovider';
export const tgUrl = (text?: string) =>
  `https://t.me/${TG_HANDLE}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
