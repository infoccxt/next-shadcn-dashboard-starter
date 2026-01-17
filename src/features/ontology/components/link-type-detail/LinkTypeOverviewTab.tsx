'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LinkType } from '@/features/ontology/types';
import {
  DetailList,
  DetailItem
} from '@/features/ontology/components/shared/DetailList';
import { ArrowLongRightIcon, LinkIcon } from '@heroicons/react/24/outline';
import { RelationshipVisualIcon } from '@/features/ontology/components/shared/RelationshipVisualIcon';
import { CopyButton } from '@/components/shared/CopyButton';

interface LinkTypeOverviewTabProps {
  linkType: LinkType;
}

export function LinkTypeOverviewTab({ linkType }: LinkTypeOverviewTabProps) {
  const { t } = useI18n();
  const rid = `ri.ontology.main.link-type.${linkType.id}`;

  return (
    <div className='flex flex-col space-y-6'>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-[1fr,300px]'>
        <div className='bg-card border-border h-full rounded-lg border p-4'>
          <DetailList>
            <DetailItem
              label={t('Link Type Name', '连接类型名称')}
              value={linkType.name}
            />
            <DetailItem
              label={t('Direction', '方向')}
              value={
                <div className='flex items-center gap-2'>
                  <RelationshipVisualIcon
                    type={linkType.cardinality}
                    className='h-4 w-4'
                  />
                  <span>{linkType.cardinality}</span>
                </div>
              }
            />
            <DetailItem
              label={t('Ontology', '本体')}
              value='Ontologize Public Ontology'
            />
            <DetailItem
              label={t('API Name', 'API 名称')}
              value={<span className='font-mono'>{linkType.apiName}</span>}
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
            <DetailItem
              label={t('Created', '创建时间')}
              value={new Date(linkType.createdAt).toLocaleDateString()}
            />
            <DetailItem label={t('Last Modified', '最后修改')} value='—' />
            <DetailItem label={t('Data Updated', '数据更新')} value='—' />
            <DetailItem
              label={t('Notes', '备注')}
              value={
                <span className='text-muted-foreground text-xs italic'>
                  {t('No notes', '无备注')}
                </span>
              }
            />
          </DetailList>
        </div>

        <div className='bg-destructive/10 border-destructive/20 flex h-full flex-col rounded-lg border p-4'>
          <p className='text-destructive mb-3 text-xs font-semibold'>
            {t('Phase 1 - Not Implemented', '第一期不实现')}
          </p>
          <DetailList className='flex-1'>
            <DetailItem
              label={t('Visibility', '可见性')}
              value='Normal'
              className='text-muted-foreground'
            />
            <DetailItem
              label={t('Edits', '编辑')}
              value={
                <Badge
                  variant='outline'
                  className='border-destructive/20 text-destructive bg-destructive/10'
                >
                  {t('Disabled', '禁用')}
                </Badge>
              }
              className='text-muted-foreground'
            />
          </DetailList>
        </div>
      </div>

      <Card>
        <CardHeader className='border-border border-b pb-3'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <LinkIcon className='h-5 w-5' />
              <CardTitle className='text-base font-semibold'>
                {t('Relationship', '关系')}
              </CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent className='p-6'>
          <div className='flex items-center justify-center gap-4'>
            <div className='flex flex-col items-center gap-2'>
              <Badge variant='outline' className='text-xs'>
                {linkType.sourceObjectType}
              </Badge>
              <span className='text-muted-foreground text-2xs'>Source</span>
            </div>
            <ArrowLongRightIcon className='h-6 w-6' />
            <div className='flex flex-col items-center gap-2'>
              <Badge variant='outline' className='text-xs'>
                {linkType.targetObjectType}
              </Badge>
              <span className='text-muted-foreground text-2xs'>Target</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
