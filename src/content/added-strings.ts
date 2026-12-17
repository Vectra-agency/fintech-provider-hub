import type { Lang } from '@/lib/i18n';

/**
 * UI strings that do NOT exist in the prototype (features marked [новое] in the PRD).
 * Everything here needs copy/legal approval before release; prototype texts live in en.ts / ru.ts.
 */
export const ADDED = {
  en: {
    // landmark labels: the prototype hard-codes these in English on both languages
    landmarks: { main: 'Main', mobile: 'Mobile', language: 'Language' },
    /** Home hero visual: the wallet home screen (YOURBRAND) in front, its admin panel behind. */
    hero: { label: 'Wallet home screen in front of its admin panel' },
  },
  ru: {
    landmarks: { main: 'Основное меню', mobile: 'Мобильное меню', language: 'Язык' },
    hero: { label: 'Главный экран кошелька на фоне его панели управления' },
  },
} as const satisfies Record<Lang, unknown>;
