'use client';

import { useMemo } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';
import { useQueryState } from 'nuqs';
import {
  ChartBarIcon,
  ClockIcon,
  CubeIcon,
  DocumentTextIcon,
  EyeIcon,
  ServerIcon,
  ShieldCheckIcon,
  Squares2X2Icon
} from '@heroicons/react/24/outline';
import {
  getOntologyObjectTypes,
  getPropertiesByObjectTypeId,
  mockActionTypes,
  mockLinkTypes
} from '@/mocks/ontology';
import { OverviewTab } from '@/features/ontology/components/object-type-detail/OverviewTab';
import { PropertiesTab } from '@/features/ontology/components/object-type-detail/PropertiesTab';
import { DatasourcesTab } from '@/features/ontology/components/object-type-detail/DatasourcesTab';
import { UsageTab } from '@/features/ontology/components/object-type-detail/UsageTab';
import { OntologyDetailHeader } from '@/features/ontology/components/detail-header';

export default function ObjectTypeDetailClient({
  objectTypeId
}: {
  objectTypeId: string;
}) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useQueryState('tab', {
    defaultValue: 'overview'
  });

  const objectType = useMemo(() => {
    const { items } = getOntologyObjectTypes('normal');
    const found = items?.find((ot) => ot.id === objectTypeId);

    if (found) {
      const { items: properties } = getPropertiesByObjectTypeId(objectTypeId);
      return {
        ...found,
        properties: properties || []
      };
    }
    return null;
  }, [objectTypeId]);

  if (!objectType) {
    return (
      <div className='p-6'>
        <div className='text-muted-foreground rounded-lg border p-6 text-center'>
          {t('ontology.objectTypes.error', '加载对象类型失败')}
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <OverviewTab
            objectType={objectType}
            properties={objectType.properties || []}
            actionTypes={mockActionTypes}
            linkTypes={mockLinkTypes}
          />
        );
      case 'properties':
        return <PropertiesTab properties={objectType.properties || []} />;
      case 'datasources':
        return (
          <DatasourcesTab
            dataStatus={objectType.dataStatus}
            lastSyncedAt={objectType.lastSyncedAt}
          />
        );
      case 'usage':
        return <UsageTab />;
      case 'object-views':
        return (
          <div className='text-muted-foreground bg-muted/10 rounded-lg border border-dashed p-8 text-center'>
            <p>对象视图可视化将在此处集成。</p>
            <p className='mt-2 text-xs'>Powered by Kaiwu AI</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className='bg-background min-h-screen pb-8'>
      <OntologyDetailHeader
        title={objectType.name}
        status={objectType.status}
        icon={<CubeIcon className='h-6 w-6' />}
        tabs={[
          {
            id: 'overview',
            label: t('Overview', '概览'),
            icon: <DocumentTextIcon className='h-4 w-4' />,
            active: activeTab === 'overview',
            onClick: () => setActiveTab('overview')
          },
          {
            id: 'properties',
            label: t('Properties', '属性'),
            icon: <Squares2X2Icon className='h-4 w-4' />,
            count: objectType.properties?.length,
            active: activeTab === 'properties',
            onClick: () => setActiveTab('properties')
          },
          {
            id: 'datasources',
            label: t('Datasources', '数据源'),
            icon: <ServerIcon className='h-4 w-4' />,
            active: activeTab === 'datasources',
            onClick: () => setActiveTab('datasources')
          },
          {
            id: 'object-views',
            label: t('Object views', '对象视图'),
            icon: <EyeIcon className='h-4 w-4' />,
            active: activeTab === 'object-views',
            onClick: () => setActiveTab('object-views')
          },
          {
            id: 'usage',
            label: t('Usage', '用量'),
            icon: <ChartBarIcon className='h-4 w-4' />,
            active: activeTab === 'usage',
            onClick: () => setActiveTab('usage')
          },
          {
            id: 'history',
            label: t('History', '历史'),
            icon: <ClockIcon className='h-4 w-4' />,
            disabled: true
          },
          {
            id: 'security',
            label: t('Security', '安全性'),
            icon: <ShieldCheckIcon className='h-4 w-4' />,
            disabled: true
          }
        ]}
      />

      <div className='p-6'>{renderContent()}</div>
    </div>
  );
}
