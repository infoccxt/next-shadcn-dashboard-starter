export { APP_LANG_STORAGE_KEY, type AppLang } from './types';
export type { Dictionary } from './utils';
export { getDictionary, translate } from './utils';

import { zhCN } from './locales/zh-CN';
import { enUS } from './locales/en-US';

export const dictionaries = {
  'zh-CN': zhCN,
  'en-US': enUS
} as const;
