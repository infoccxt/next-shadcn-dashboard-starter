'use client';

import { useMemo } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';
import { getOntologyActionTypes } from '@/mocks/ontology';
import { OntologyDetailHeader } from '@/features/ontology/components/detail-header';
import { useQueryState } from 'nuqs';
import {
  BoltIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  CodeBracketIcon,
  CpuChipIcon,
  CubeIcon,
  DocumentTextIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import {
  DetailList,
  DetailItem
} from '@/features/ontology/components/shared/DetailList';
import { RulesTab } from '@/features/ontology/components/action-type-detail/RulesTab';
import { FormTab } from '@/features/ontology/components/action-type-detail/FormTab';
import { UsageTab } from '@/features/ontology/components/object-type-detail/UsageTab';

export default function ActionTypeDetailClient({
  actionTypeId
}: {
  actionTypeId: string;
}) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useQueryState('tab', {
    defaultValue: 'overview'
  });

  const actionType = useMemo(() => {
    const { items } = getOntologyActionTypes('normal');
    return items?.find((at) => at.id === actionTypeId) || null;
  }, [actionTypeId]);

  if (!actionType) {
    return (
      <div className='p-6'>
        <div className='text-muted-foreground rounded-lg border p-6 text-center'>
          {t('ontology.actionTypes.error', '加载动作类型失败')}
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
            <div className='bg-card border-border rounded-lg border p-4'>
              <DetailList>
                <DetailItem
                  label='ID'
                  value={<span className='font-mono'>{actionType.id}</span>}
                />
                <DetailItem
                  label={t('ontology.actionTypes.columns.kind', '类型')}
                  value={actionType.kind}
                />
                <DetailItem
                  label={t(
                    'ontology.actionTypes.columns.objectType',
                    '对象类型'
                  )}
                  value={actionType.objectTypeName || '—'}
                />
                <DetailItem
                  label={t('ontology.actionTypes.columns.created', '创建时间')}
                  value={new Date(actionType.createdAt).toLocaleDateString()}
                />
              </DetailList>
            </div>
          </div>
        );
      case 'rules':
        return <RulesTab />;
      case 'form':
        return <FormTab />;
      case 'usage':
        return <UsageTab />;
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
        title={actionType.name}
        subtitle={actionType.apiName}
        status={actionType.status}
        description={actionType.description}
        icon={<CubeIcon className='h-6 w-6' />}
        tabs={[
          {
            id: 'overview',
            label: t('templates.detail.tabs.overview', '概览'),
            icon: <DocumentTextIcon className='h-4 w-4' />,
            active: activeTab === 'overview',
            onClick: () => setActiveTab('overview')
          },
          {
            id: 'rules',
            label: t('Rules', '规则'),
            icon: <BoltIcon className='h-4 w-4' />,
            active: activeTab === 'rules',
            onClick: () => setActiveTab('rules')
          },
          {
            id: 'form',
            label: t('Form', '表单'),
            icon: <ClipboardDocumentListIcon className='h-4 w-4' />,
            active: activeTab === 'form',
            onClick: () => setActiveTab('form')
          },
          {
            id: 'functions',
            label: t('Functions', '功能'),
            icon: <CodeBracketIcon className='h-4 w-4' />,
            active: activeTab === 'functions',
            onClick: () => setActiveTab('functions')
          },
          {
            id: 'automations',
            label: t('Automations', '自动化'),
            icon: <CpuChipIcon className='h-4 w-4' />,
            active: activeTab === 'automations',
            onClick: () => setActiveTab('automations')
          },
          {
            id: 'security',
            label: t('Security', '安全性'),
            icon: <ShieldCheckIcon className='h-4 w-4' />,
            active: activeTab === 'security',
            onClick: () => setActiveTab('security')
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
            active: activeTab === 'history',
            onClick: () => setActiveTab('history')
          }
        ]}
      />

      <div className='p-6'>{renderContent()}</div>
    </div>
  );
}
