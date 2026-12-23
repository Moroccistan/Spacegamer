import type { LanguageCode, TranslationDict } from '../types';
import { de, en, es, fr, pt } from './group1';
import { ar, id, it, ru, tr } from './group2';
import { hi, ko, pl, th, vi } from './group3';
import { ja, ms, nl, tl, zh } from './group4';

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en,
  es,
  pt,
  fr,
  de,
  ar,
  id,
  ru,
  it,
  tr,
  pl,
  vi,
  th,
  hi,
  ko,
  ja,
  nl,
  ms,
  tl,
  zh,
};
