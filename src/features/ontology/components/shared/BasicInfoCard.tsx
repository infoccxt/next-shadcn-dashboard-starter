'use client';

import { ReactNode } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';
import { Badge } from '@/components/ui/badge';
import { DetailItem } from './DetailList';
import { CopyButton } from '@/components/shared/CopyButton';
import type { ObjectTypeDataStatus } from '@/features/ontology/types';

interface BasicInfoField {
  label: string;
  value: ReactNode;
}

interface BasicInfoCardProps {
  name: string;
  apiName: string;
  rid: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  dataStatus?: ObjectTypeDataStatus;
  lastSyncedAt?: string;
  additionalFields?: BasicInfoField[];
}

export function BasicInfoCard({
  name,
  apiName,
  rid,
  description,
  createdAt,
  updatedAt,
  dataStatus,
  lastSyncedAt,
  additionalFields = []
}: BasicInfoCardProps) {
  const { t } = useI18n();

  const getDataStatusBadge = (status?: ObjectTypeDataStatus) => {
    if (!status) return null;

    const statusConfig = {
      Synced: {
        label: t('Synced', '已同步'),
        className: 'bg-success/10 text-success border-success/20'
      },
      Syncing: {
        label: t('Syncing', '同步中'),
        className: 'bg-info/10 text-info border-info/20'
      },
      NotSynced: {
        label: t('Not Synced', '未同步'),
        className: 'bg-muted text-muted-foreground border-border'
      },
      Failed: {
        label: t('Sync Failed', '同步失败'),
        className: 'bg-destructive/10 text-destructive border-destructive/20'
      }
    };

    const config = statusConfig[status];
    return (
      <Badge variant='outline' className={config.className}>
        {config.label}
      </Badge>
    );
  };

  return (
    <div className='grid grid-cols-12 gap-6'>
      <div className='bg-card border-border col-span-8 flex h-full flex-col rounded-lg border p-4'>
        <div className='grid grid-cols-2 gap-x-8 gap-y-3'>
          <DetailItem label={t('Chinese Name', '中文名称')} value={name} />
          <DetailItem
            label={t('English Identifier (API Name)', '英文标识（API 名称）')}
            value={<span className='font-mono'>{apiName}</span>}
          />
          <DetailItem
            label='RID'
            value={
              <div className='flex items-center gap-1'>
                <span className='max-w-xs truncate font-mono' title={rid}>
                  {rid}
                </span>
                <CopyButton
                  value={rid}
                  label={t('Copy RID', '复制 RID')}
                  copiedLabel={t('Copied!', '已复制！')}
                />
              </div>
            }
          />
          {additionalFields.map((field, index) => (
            <DetailItem key={index} label={field.label} value={field.value} />
          ))}
          {dataStatus && (
            <DetailItem
              label={t('Data Status', '数据状态')}
              value={
                <div className='flex items-center gap-2'>
                  {getDataStatusBadge(dataStatus)}
                  {lastSyncedAt && (
                    <span className='text-muted-foreground text-xs'>
                      {t('Last synced', '最后同步')}:{' '}
                      {new Date(lastSyncedAt).toLocaleString('zh-CN', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                        hour12: false
                      })}
                    </span>
                  )}
                </div>
              }
            />
          )}
          <DetailItem
            label={t('Description', '描述')}
            value={description || '—'}
          />
          <DetailItem
            label={t('Metadata Updated', '元数据更新时间')}
            value={new Date(updatedAt).toLocaleString('zh-CN', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false
            })}
          />
          <DetailItem
            label={t('Created', '创建时间')}
            value={new Date(createdAt).toLocaleString('zh-CN', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false
            })}
          />
        </div>
      </div>

      <div className='bg-destructive/10 border-destructive/20 col-span-4 flex h-full flex-col rounded-lg border p-4'>
        <p className='text-destructive mb-3 text-xs font-semibold'>
          {t('Phase 1 - Not Implemented', '第一期不实现')}
        </p>
      </div>
    </div>
  );
}
