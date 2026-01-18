'use client';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/shared/EmptyState';
import { useI18n } from '@/components/shared/i18n-provider';
import { getOverviewFeatureCards } from '@/mocks/demo';

export function OverviewFeatureGrid() {
  const { t } = useI18n();
  const data = getOverviewFeatureCards();

  if ('error' in data) {
    return (
      <EmptyState
        title={t('templates.overview.states.error')}
        description={t('templates.overview.states.errorDescription')}
      />
    );
  }

  if (data.items.length === 0) {
    return (
      <EmptyState
        title={t('templates.overview.states.empty')}
        description={t('templates.overview.states.emptyDescription')}
      />
    );
  }

  return (
    <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'>
      {data.items.map((item) => (
        <Card key={item.id} className='gap-2 p-4 shadow-none'>
          <CardTitle className='text-sm'>{t(item.titleKey)}</CardTitle>
          <CardDescription className='text-xs leading-relaxed'>
            {t(item.descriptionKey)}
          </CardDescription>
        </Card>
      ))}
    </div>
  );
}
