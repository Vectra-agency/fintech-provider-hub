import type { Lang } from '@/lib/i18n';
import type { AddedStrings } from './types';
import { pack as ZH } from './locales/zh';
import { pack as ES } from './locales/es';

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
    /** Legal pages: the note on translations and the inventory block of the Cookie Policy. */
    legal: {
      translation: null,
      cookies: {
        h: '6. Technologies used on this website',
        intro: 'This website sets no cookies and loads no third-party scripts, advertising or marketing technologies. It keeps one setting in your browser:',
        cols: ['Name', 'Type', 'Purpose', 'Duration'],
        brand: ['Local storage, preference', 'Remembers the colour palette you picked for the product screens. Saved only when you pick a palette.', 'Until you clear your browser storage'],
        noAnalytics: 'No analytics service is connected at the moment.',
        analytics: 'Visits and button clicks are counted with {provider}, which sets no cookies, stores nothing in your browser and does not identify visitors.',
        consent: 'Nothing on this list needs your consent, so the website shows no cookie banner.',
      },
    },
  },
  ru: {
    landmarks: { main: 'Основное меню', mobile: 'Мобильное меню', language: 'Язык' },
    hero: { label: 'Главный экран кошелька на фоне его панели управления' },
    legal: {
      translation: { before: 'Перевод для удобства. При расхождении действует ', link: 'английская версия', after: '.' },
      cookies: {
        h: '6. Технологии на этом сайте',
        intro: 'Сайт не устанавливает cookie и не загружает сторонние скрипты, рекламные и маркетинговые технологии. В браузере сохраняется одна настройка:',
        cols: ['Название', 'Тип', 'Назначение', 'Срок хранения'],
        brand: ['Локальное хранилище, предпочтения', 'Запоминает цветовую палитру, выбранную для экранов продукта. Сохраняется, только когда вы выбираете палитру.', 'Пока вы не очистите хранилище браузера'],
        noAnalytics: 'Сервис аналитики сейчас не подключён.',
        analytics: 'Посещения и нажатия кнопок считает {provider}: он не устанавливает cookie, ничего не сохраняет в браузере и не определяет личность посетителей.',
        consent: 'Ничто из перечисленного не требует вашего согласия, поэтому сайт не показывает баннер cookie.',
      },
    },
  },
  zh: ZH.added,
  es: ES.added,
} as const satisfies Record<Lang, AddedStrings>;
