'use client';

import { useParams, useSearchParams } from 'next/navigation';
import {
  ChartBarIcon,
  ClockIcon,
  LinkIcon,
  RectangleGroupIcon,
  ServerIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

import { getOntologyLinkTypes } from '@/mocks/ontology';
import { OntologyDetailHeader } from '@/features/ontology/components/detail-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { LinkTypeOverviewTab } from '@/features/ontology/components/link-type-detail/LinkTypeOverviewTab';
import { DatasourcesTab } from '@/features/ontology/components/object-type-detail/DatasourcesTab';

export default function LinkTypeDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { t } = useI18n();

  const id = typeof params.id === 'string' ? params.id : '';
  const { items: linkTypes } = getOntologyLinkTypes('normal');
  const linkType = linkTypes?.find((r) => r.id === id);

  const activeTab = searchParams?.get('tab') ?? 'overview';

  if (!linkType) {
    return (
      <div className='p-6'>
        <div className='text-muted-foreground rounded-lg border p-6 text-center'>
          {t('ontology.linkTypes.error', '未找到链接类型')}
        </div>
      </div>
    );
  }

  const baseHref = `/dashboard/ontology/link-types/${id}`;

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <LinkTypeOverviewTab linkType={linkType} />;
      case 'datasources':
        return <DatasourcesTab />;
      default:
        return (
          <div className='text-muted-foreground bg-muted/10 rounded-lg border border-dashed p-8 text-center'>
            <p>
              {t(
                'Content for {tab} is not implemented in Phase 1.',
                `第一期不实现 ${activeTab} 内容。`
              )}
            </p>
          </div>
        );
    }
  };

  return (
    <div className='bg-background min-h-screen pb-8'>
      <OntologyDetailHeader
        title={linkType.name}
        subtitle={linkType.apiName}
        icon={<LinkIcon className='text-muted-foreground h-5 w-5' />}
        description={linkType.id}
        status={linkType.status}
        tabs={[
          {
            id: 'overview',
            label: t('Overview', '概览'),
            icon: <RectangleGroupIcon className='h-4 w-4' />,
            href: `${baseHref}?tab=overview`,
            active: activeTab === 'overview'
          },
          {
            id: 'datasources',
            label: t('Data Sources', '数据源'),
            icon: <ServerIcon className='h-4 w-4' />,
            href: `${baseHref}?tab=datasources`,
            active: activeTab === 'datasources'
          },
          {
            id: 'security',
            label: t('Security', '安全性'),
            icon: <ShieldCheckIcon className='h-4 w-4' />,
            disabled: true
          },
          {
            id: 'usage',
            label: t('Usage', '用量'),
            icon: <ChartBarIcon className='h-4 w-4' />,
            disabled: true
          },
          {
            id: 'history',
            label: t('History', '历史'),
            icon: <ClockIcon className='h-4 w-4' />,
            disabled: true
          }
        ]}
      />

      <div className='p-6'>{renderContent()}</div>
    </div>
  );
}
