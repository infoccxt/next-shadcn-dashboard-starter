'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/components/shared/i18n-provider';
import type { AppLang } from '@/lib/i18n';

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();

  const label =
    lang === 'en-US' ? t('header.language.en') : t('header.language.zh');

  const choose = (next: AppLang) => {
    setLang(next);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='outline' size='sm'>
          {label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={() => choose('zh-CN')}>
          {t('header.language.zh')}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => choose('en-US')}>
          {t('header.language.en')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
