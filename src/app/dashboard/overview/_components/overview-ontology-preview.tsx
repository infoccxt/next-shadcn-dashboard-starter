'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/shared/EmptyState';
import { useI18n } from '@/components/shared/i18n-provider';
import { getOverviewOntologies } from '@/mocks/demo';

export function OverviewOntologyPreview() {
  const { t } = useI18n();
  const data = getOverviewOntologies();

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
    <div className='space-y-4'>
      <h2 className='text-lg font-semibold'>本体预览</h2>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {data.items.map((ontology) => (
          <Card key={ontology.id}>
            <CardHeader className='pb-3'>
              <CardTitle className='text-base'>{ontology.name}</CardTitle>
              <p className='text-muted-foreground text-xs'>
                {ontology.description}
              </p>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-3 gap-3'>
                <div className='flex flex-col items-center gap-1'>
                  <span className='text-muted-foreground text-xs'>
                    对象类型
                  </span>
                  <span className='text-sm font-semibold tabular-nums'>
                    {ontology.objectTypes}
                  </span>
                </div>
                <div className='flex flex-col items-center gap-1'>
                  <span className='text-muted-foreground text-xs'>
                    连接类型
                  </span>
                  <span className='text-sm font-semibold tabular-nums'>
                    {ontology.linkTypes}
                  </span>
                </div>
                <div className='flex flex-col items-center gap-1'>
                  <span className='text-muted-foreground text-xs'>
                    动作类型
                  </span>
                  <span className='text-sm font-semibold tabular-nums'>
                    {ontology.actionTypes}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
