'use client';

import React from 'react';
import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { useI18n } from '@/components/shared/i18n-provider';
import { OverviewHero } from './overview-hero';
import { OverviewFeatureGrid } from './overview-feature-grid';
import { OverviewOntologyPreview } from './overview-ontology-preview';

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
      <OverviewHero />
      <PageHeader
        title={t('templates.overview.title')}
        description={t('templates.overview.description')}
      />

      <OverviewFeatureGrid />
      <OverviewOntologyPreview />
      <div className='hidden'>
        {barStats}
        {sales}
        {areaStats}
        {pieStats}
      </div>
    </PageContainer>
  );
}
