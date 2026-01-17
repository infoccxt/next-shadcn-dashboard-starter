'use client';

import { useThemeConfig } from '@/components/active-theme';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/components/shared/i18n-provider';
import { PaletteIcon } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

const DEFAULT_THEMES = [
  {
    name: 'Default',
    value: 'default'
  },
  {
    name: 'Blue',
    value: 'blue'
  },
  {
    name: 'Green',
    value: 'green'
  },
  {
    name: 'Amber',
    value: 'amber'
  }
];

const SCALED_THEMES = [
  {
    name: 'Default',
    value: 'default-scaled'
  },
  {
    name: 'Blue',
    value: 'blue-scaled'
  }
];

const MONO_THEMES = [
  {
    name: 'Mono',
    value: 'mono-scaled'
  }
];

export function ThemeSelector() {
  const { activeTheme, setActiveTheme } = useThemeConfig();
  const { t } = useI18n();

  return (
    <div className='flex items-center gap-2 group-data-[collapsible=icon]:gap-0'>
      <Label htmlFor='theme-selector' className='sr-only'>
        {t('header.theme')}
      </Label>
      <Select value={activeTheme} onValueChange={setActiveTheme}>
        <SelectTrigger
          id='theme-selector'
          className='justify-start group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:py-0 *:data-[slot=select-value]:w-12 group-data-[collapsible=icon]:[&>svg]:hidden'
        >
          <span className='text-muted-foreground hidden group-data-[collapsible=icon]:flex'>
            <PaletteIcon className='size-4' aria-hidden='true' />
          </span>
          <span className='text-muted-foreground hidden group-data-[collapsible=icon]:hidden sm:block'>
            {t('header.selectTheme')}:
          </span>
          <span className='text-muted-foreground block group-data-[collapsible=icon]:hidden sm:hidden'>
            {t('header.theme')}
          </span>
          <SelectValue
            placeholder={t('header.selectTheme')}
            className='group-data-[collapsible=icon]:hidden'
          />
        </SelectTrigger>
        <SelectContent align='end'>
          <SelectGroup>
            <SelectLabel>{t('header.themeGroups.default')}</SelectLabel>
            {DEFAULT_THEMES.map((theme) => (
              <SelectItem key={theme.name} value={theme.value}>
                {theme.name}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>{t('header.themeGroups.scaled')}</SelectLabel>
            {SCALED_THEMES.map((theme) => (
              <SelectItem key={theme.name} value={theme.value}>
                {theme.name}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>{t('header.themeGroups.mono')}</SelectLabel>
            {MONO_THEMES.map((theme) => (
              <SelectItem key={theme.name} value={theme.value}>
                {theme.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
