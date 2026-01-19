'use client';

import React from 'react';
import { PageContainer } from '@/components/shared/PageContainer';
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
  return (
    <PageContainer scrollable={false} className='overflow-visible'>
      <div className='mb-6 space-y-2'>
        <h1 className='text-2xl font-semibold'>
          欢迎回来，开始您的本体驱动数据语义建模
        </h1>
      </div>
      <OverviewHero />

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
