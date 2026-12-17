import type { Lang } from '@/lib/i18n';
import type { Dict } from './types';
import { en } from './en';
import { ru } from './ru';
import { zh } from './zh';
import { es } from './es';

const DICT: Record<Lang, Dict> = { en, ru, zh, es };
export const getDict = (lang: Lang): Dict => DICT[lang];

export type { Dict } from './types';
