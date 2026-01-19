import { zhCN } from './locales/zh-CN';
import { enUS } from './locales/en-US';
import type { AppLang } from './types';

const dictionaries = {
  'zh-CN': zhCN,
  'en-US': enUS
} as const;

export type Dictionary = typeof zhCN;

export function getDictionary(lang: AppLang): Dictionary {
  return dictionaries[lang] as Dictionary;
}

export function translate(dict: Dictionary, key: string): string {
  const value = key.split('.').reduce<unknown>((acc, part) => {
    if (
      acc &&
      typeof acc === 'object' &&
      part in (acc as Record<string, unknown>)
    ) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, dict);

  return typeof value === 'string' ? value : key;
}
