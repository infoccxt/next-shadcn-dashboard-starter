'use client';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/shared/EmptyState';
import { useI18n } from '@/components/shared/i18n-provider';
import { getOverviewFeatureCards } from '@/mocks/demo';
import Link from 'next/link';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

const FEATURE_LINKS = {
  'ovf-001': '/dashboard/home',
  'ovf-002': '/dashboard/ontology/object-types',
  'ovf-003': '/dashboard/ontology/object-types/new',
  'ovf-004': '/dashboard/ontology/link-types/new',
  'ovf-005': '/dashboard/ontology/action-types/new'
} as const;

const FEATURE_LINK_LABELS = {
  'ovf-001': '新建数据源',
  'ovf-002': '新建本体空间',
  'ovf-003': '新建对象类型',
  'ovf-004': '新建链接类型',
  'ovf-005': '新建动作类型'
} as const;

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
    <div className='space-y-4'>
      <h2 className='text-lg font-semibold'>快速创建本体</h2>
      <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'>
        {data.items.map((item) => {
          const linkHref =
            FEATURE_LINKS[item.id as keyof typeof FEATURE_LINKS] || '#';
          const linkLabel =
            FEATURE_LINK_LABELS[item.id as keyof typeof FEATURE_LINK_LABELS] ||
            '新建';

          return (
            <Card key={item.id} className='gap-2 p-4 shadow-none'>
              <CardTitle className='text-sm'>{t(item.titleKey)}</CardTitle>
              <CardDescription className='text-xs leading-relaxed'>
                {t(item.descriptionKey)}
              </CardDescription>
              <Link
                href={linkHref}
                className='text-primary hover:text-primary/80 mt-2 inline-flex items-center gap-1 text-xs font-medium transition-colors'
              >
                {linkLabel}
                <ArrowTopRightOnSquareIcon className='h-3 w-3' />
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
