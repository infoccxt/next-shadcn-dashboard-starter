'use client';

import { Globe } from 'lucide-react';
import { useI18n } from './LanguageProvider';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  return (
    <button
      type='button'
      onClick={toggleLanguage}
      className='group border-border bg-background text-foreground hover:border-border/70 hover:bg-muted relative inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium shadow-sm transition-all hover:shadow'
      aria-label={t('Toggle language', '切换语言')}
      title={t('Switch to English', '切换到中文')}
    >
      <Globe className='text-muted-foreground group-hover:text-foreground h-3.5 w-3.5 transition-colors' />
      <span className='flex items-center gap-1'>
        <span
          className={`transition-colors ${
            language === 'en'
              ? 'text-foreground font-semibold'
              : 'text-muted-foreground'
          }`}
        >
          EN
        </span>
        <span className='text-muted-foreground/60'>/</span>
        <span
          className={`transition-colors ${
            language === 'zh'
              ? 'text-foreground font-semibold'
              : 'text-muted-foreground'
          }`}
        >
          中文
        </span>
      </span>
    </button>
  );
}
