import type { LanguageCode, LanguageMeta } from './types';

export const LANGUAGE_STORAGE_KEY = 'spacestan_lang';

export const DEFAULT_LANGUAGE: LanguageCode = 'en';

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', shortCode: 'EN', nativeName: 'English', dir: 'ltr' },
  { code: 'es', shortCode: 'ES', nativeName: 'Español', dir: 'ltr' },
  { code: 'pt', shortCode: 'PT', nativeName: 'Português', dir: 'ltr' },
  { code: 'fr', shortCode: 'FR', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', shortCode: 'DE', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'ar', shortCode: 'AR', nativeName: 'العربية', dir: 'rtl' },
  { code: 'id', shortCode: 'ID', nativeName: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'ru', shortCode: 'RU', nativeName: 'Русский', dir: 'ltr' },
  { code: 'it', shortCode: 'IT', nativeName: 'Italiano', dir: 'ltr' },
  { code: 'tr', shortCode: 'TR', nativeName: 'Türkçe', dir: 'ltr' },
  { code: 'pl', shortCode: 'PL', nativeName: 'Polski', dir: 'ltr' },
  { code: 'vi', shortCode: 'VI', nativeName: 'Tiếng Việt', dir: 'ltr' },
  { code: 'th', shortCode: 'TH', nativeName: 'ไทย', dir: 'ltr' },
  { code: 'hi', shortCode: 'HI', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'ko', shortCode: 'KO', nativeName: '한국어', dir: 'ltr' },
  { code: 'ja', shortCode: 'JA', nativeName: '日本語', dir: 'ltr' },
  { code: 'nl', shortCode: 'NL', nativeName: 'Nederlands', dir: 'ltr' },
  { code: 'ms', shortCode: 'MS', nativeName: 'Bahasa Melayu', dir: 'ltr' },
  { code: 'tl', shortCode: 'TL', nativeName: 'Filipino', dir: 'ltr' },
  { code: 'zh', shortCode: 'ZH', nativeName: '简体中文', dir: 'ltr' },
];

const SUPPORTED_CODE_SET = new Set<string>(
  SUPPORTED_LANGUAGES.map((item) => item.code)
);

export function normalizeLanguageTag(tag: string | undefined | null): LanguageCode | null {
  if (!tag) return null;
  const base = tag.trim().toLowerCase().split(/[-_]/)[0];
  if (!base) return null;
  const mapped = base === 'fil' ? 'tl' : base;
  return SUPPORTED_CODE_SET.has(mapped) ? (mapped as LanguageCode) : null;
}

export function getLanguageMeta(code: LanguageCode): LanguageMeta {
  return (
    SUPPORTED_LANGUAGES.find((item) => item.code === code) ??
    SUPPORTED_LANGUAGES[0]
  );
}

export function detectInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;

  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const normalizedSaved = normalizeLanguageTag(saved);
    if (normalizedSaved) return normalizedSaved;
  } catch {
    // Ignore storage access errors
  }

  const browserCandidates: string[] = [];
  if (Array.isArray(window.navigator.languages)) {
    browserCandidates.push(...window.navigator.languages);
  }
  if (window.navigator.language) {
    browserCandidates.push(window.navigator.language);
  }

  for (const candidate of browserCandidates) {
    const match = normalizeLanguageTag(candidate);
    if (match) return match;
  }

  return DEFAULT_LANGUAGE;
}

export function interpolate(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(values, key)
      ? String(values[key])
      : match
  );
}
