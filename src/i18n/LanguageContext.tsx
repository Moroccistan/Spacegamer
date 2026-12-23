import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { trackEvent } from '../config/analytics';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  detectInitialLanguage,
  getLanguageMeta,
} from './languages';
import { TRANSLATIONS } from './translations';
import type { LanguageCode, LanguageMeta, TranslationDict } from './types';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
  t: TranslationDict;
  dir: 'ltr' | 'rtl';
  isRTL: boolean;
  currentMeta: LanguageMeta;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() =>
    detectInitialLanguage()
  );
  const languageRef = useRef<LanguageCode>(language);
  languageRef.current = language;

  const currentMeta = useMemo(() => getLanguageMeta(language), [language]);
  const t = TRANSLATIONS[language] ?? TRANSLATIONS[DEFAULT_LANGUAGE];
  const dir = currentMeta.dir;
  const isRTL = dir === 'rtl';

  const setLanguage = useCallback((code: LanguageCode) => {
    const previous = languageRef.current;
    setLanguageState(code);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    } catch {
      // Ignore storage access errors
    }
    if (previous !== code) {
      trackEvent('language_change', {
        previous_language: previous,
        language_code: code,
      });
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = language;
    html.dir = dir;

    document.title = t.meta.siteTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', t.meta.siteDescription);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', t.meta.siteTitle);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', t.meta.siteDescription);
    }
  }, [language, dir, t]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t,
      dir,
      isRTL,
      currentMeta,
    }),
    [language, setLanguage, t, dir, isRTL, currentMeta]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useI18n(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useI18n must be used within a LanguageProvider');
  }
  return ctx;
}
