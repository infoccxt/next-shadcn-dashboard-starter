'use client';

import React from 'react';
import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { OverviewStats } from '@/features/overview/components/overview-stats';
import { useI18n } from '@/components/shared/i18n-provider';

export function OverviewShell({
  sales,
  pieStats,
  barStats,
  areaStats
}: {
  sales: React.ReactNode;
  pieStats: React.ReactNode;
  barStats: React.ReactNode;
  areaStats: React.ReactNode;
}) {
  const { t } = useI18n();

  return (
    <PageContainer scrollable={false} className='overflow-visible'>
      <PageHeader
        title={t('templates.overview.title')}
        description={t('templates.overview.description')}
      />

      <OverviewStats />
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7'>
        <div className='col-span-4'>{barStats}</div>
        <div className='col-span-4 md:col-span-3'>{sales}</div>
        <div className='col-span-4'>{areaStats}</div>
        <div className='col-span-4 md:col-span-3'>{pieStats}</div>
      </div>
    </PageContainer>
  );
}
