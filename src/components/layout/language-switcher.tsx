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
import { IconLanguage } from '@tabler/icons-react';
import { useSidebar } from '@/components/ui/sidebar';

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';

  const label =
    lang === 'en-US' ? t('header.language.en') : t('header.language.zh');

  const choose = (next: AppLang) => {
    setLang(next);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant='secondary'
          size={isCollapsed ? 'icon' : 'sm'}
          className={isCollapsed ? 'size-8' : ''}
        >
          {isCollapsed ? <IconLanguage className='size-4' /> : label}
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
