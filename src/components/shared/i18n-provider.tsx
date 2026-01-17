'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import {
  APP_LANG_STORAGE_KEY,
  type AppLang,
  getDictionary,
  translate,
  type Dictionary
} from '@/lib/i18n';

type I18nContextValue = {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  dict: Dictionary;
  t: (keyOrEn: string, zh?: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  children,
  defaultLang = 'zh-CN'
}: {
  children: React.ReactNode;
  defaultLang?: AppLang;
}) {
  const [lang, setLangState] = useState<AppLang>(() => {
    if (typeof window === 'undefined') return defaultLang;
    try {
      const stored = window.localStorage.getItem(
        APP_LANG_STORAGE_KEY
      ) as AppLang | null;

      if (stored === 'zh-CN' || stored === 'en-US') {
        return stored;
      }
    } catch {
      // ignore
    }

    return defaultLang;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(APP_LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }

    document.documentElement.lang = lang;
  }, [lang]);

  const dict = useMemo(() => getDictionary(lang), [lang]);
  const t = useMemo(
    () => (keyOrEn: string, zh?: string) => {
      // Support both single key and (en, zh) parameter calling styles
      if (zh !== undefined) {
        // Old style: t("English", "中文")
        // Return Chinese by default, English only for en-US
        return lang === 'en-US' ? keyOrEn : zh;
      }
      // New style: t("key")
      return translate(dict, keyOrEn);
    },
    [dict, lang]
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      dict,
      t
    }),
    [lang, dict, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
