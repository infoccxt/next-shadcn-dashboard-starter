'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ObjectType,
  ActionType,
  LinkType,
  Attribute
} from '@/features/ontology/types';
import { ResourceListItem } from '@/features/ontology/components/shared/ResourceListItem';
import {
  CubeIcon,
  KeyIcon,
  LinkIcon,
  PlusIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { DataPreviewTable } from './DataPreviewTable';
import { getObjectInstancesByType } from '@/mocks/ontology';
import { BasicInfoCard } from '../shared/BasicInfoCard';

interface OverviewTabProps {
  objectType: ObjectType;
  properties: Attribute[];
  actionTypes: ActionType[];
  linkTypes?: LinkType[];
}

export function OverviewTab({
  objectType,
  properties,
  actionTypes,
  linkTypes = []
}: OverviewTabProps) {
  const { t } = useI18n();
  const rid = `ri.ontology.main.object-type.${objectType.id}`;

  const { items: instances } = getObjectInstancesByType(objectType.id);
  const actualObjectCount = instances?.length ?? 0;

  return (
    <div className='flex flex-col space-y-6'>
      <BasicInfoCard
        name={objectType.name}
        apiName={objectType.apiName}
        rid={rid}
        description={objectType.description}
        createdAt={objectType.createdAt}
        updatedAt={objectType.updatedAt}
        dataStatus={objectType.dataStatus}
        lastSyncedAt={objectType.lastSyncedAt}
        additionalFields={[
          {
            label: t('Object Count', '对象数量'),
            value: actualObjectCount.toLocaleString()
          }
        ]}
      />

      <div className='grid grid-cols-3 gap-6'>
        <Card>
          <CardHeader className='border-border border-b pb-3'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <CardTitle className='text-base font-semibold'>
                  {t('Properties', '属性')}
                </CardTitle>
                <Badge variant='secondary'>{properties.length}</Badge>
              </div>
              <Button
                variant='ghost'
                size='sm'
                className='text-primary hover:text-primary/80 h-7 px-2'
              >
                <PlusIcon className='mr-1 h-4 w-4' />
                {t('New', '新建')}
              </Button>
            </div>
          </CardHeader>
          <CardContent className='max-h-80 overflow-y-auto p-0'>
            <div className='divide-border divide-y'>
              {properties.map((prop) => (
                <ResourceListItem
                  key={prop.id}
                  icon={
                    <span className='text-xs font-medium'>
                      {prop.dataType.substring(0, 3)}
                    </span>
                  }
                  title={prop.name}
                  subtitle={prop.apiName}
                  actions={
                    <>
                      {prop.isPrimaryKey && (
                        <KeyIcon
                          className='text-chart-1 h-4 w-4'
                          title={t('Primary Key', '主键')}
                        />
                      )}
                      {prop.isTitle && (
                        <TagIcon
                          className='text-chart-2 h-4 w-4'
                          title={t('Title', '标题')}
                        />
                      )}
                    </>
                  }
                />
              ))}
              {properties.length === 0 && (
                <div className='text-muted-foreground p-8 text-center text-sm'>
                  {t('No properties', '暂无属性')}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='border-border border-b pb-3'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <CardTitle className='text-base font-semibold'>
                  {t('Action Types', '动作类型')}
                </CardTitle>
                <Badge variant='secondary'>{actionTypes.length}</Badge>
              </div>
              <Button
                variant='ghost'
                size='sm'
                className='text-primary hover:text-primary/80 h-7 px-2'
              >
                <PlusIcon className='mr-1 h-4 w-4' />
                {t('New', '新建')}
              </Button>
            </div>
          </CardHeader>
          <CardContent className='max-h-80 overflow-y-auto p-0'>
            <div className='divide-border divide-y'>
              {actionTypes.map((action) => (
                <ResourceListItem
                  key={action.id}
                  icon={<CubeIcon className='h-4 w-4' />}
                  title={action.name}
                  subtitle={action.description || '—'}
                  actions={
                    <Badge variant='outline' className='text-xs'>
                      {action.status}
                    </Badge>
                  }
                />
              ))}
              {actionTypes.length === 0 && (
                <div className='text-muted-foreground p-8 text-center text-sm'>
                  {t('No action types', '暂无动作类型')}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='border-border border-b pb-3'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <CardTitle className='text-base font-semibold'>
                  {t('Link Types', '链接类型')}
                </CardTitle>
                <Badge variant='secondary'>{linkTypes.length}</Badge>
              </div>
              <Button
                variant='ghost'
                size='sm'
                className='text-primary hover:text-primary/80 h-7 px-2'
              >
                <PlusIcon className='mr-1 h-4 w-4' />
                {t('New', '新建')}
              </Button>
            </div>
          </CardHeader>
          <CardContent className='max-h-80 overflow-y-auto p-0'>
            <div className='divide-border divide-y'>
              {linkTypes.map((link) => (
                <ResourceListItem
                  key={link.id}
                  icon={<LinkIcon className='h-4 w-4' />}
                  title={link.name}
                  subtitle={link.cardinality}
                  actions={
                    <Badge variant='outline' className='text-xs'>
                      {link.status}
                    </Badge>
                  }
                />
              ))}
              {linkTypes.length === 0 && (
                <div className='text-muted-foreground p-8 text-center text-sm'>
                  {t('No link types', '暂无链接类型')}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <DataPreviewTable
        objectTypeId={objectType.id}
        dataStatus={objectType.dataStatus}
      />
    </div>
  );
}
