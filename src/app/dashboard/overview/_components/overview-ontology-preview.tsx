'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { EmptyState } from '@/components/shared/EmptyState';
import { useI18n } from '@/components/shared/i18n-provider';
import { getOverviewOntologyPreview } from '@/mocks/demo';

export function OverviewOntologyPreview() {
  const { t } = useI18n();
  const data = getOverviewOntologyPreview();

  if ('error' in data) {
    return (
      <EmptyState
        title={t('templates.overview.states.error')}
        description={t('templates.overview.states.errorDescription')}
      />
    );
  }

  if (!data.item) {
    return (
      <EmptyState
        title={t('templates.overview.states.empty')}
        description={t('templates.overview.states.emptyDescription')}
      />
    );
  }

  return (
    <Card>
      <CardHeader className='border-b pb-4'>
        <CardTitle className='text-base'>{t(data.item.titleKey)}</CardTitle>
        <CardDescription>{t(data.item.descriptionKey)}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
          {data.item.metrics.map((metric) => (
            <div
              key={metric.id}
              className='bg-muted flex flex-col gap-1 rounded-lg border p-4'
            >
              <div className='text-muted-foreground text-xs'>
                {t(metric.labelKey)}
              </div>
              <div className='text-lg font-semibold tabular-nums'>
                {metric.value}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
