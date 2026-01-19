'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowTopRightOnSquareIcon,
  ChevronDownIcon,
  InformationCircleIcon,
  ServerIcon
} from '@heroicons/react/24/outline';
import { PipelineVisualization } from '@/features/ontology/components/pipeline-visualization';
import type { ObjectTypeDataStatus } from '@/features/ontology/types';

interface DatasourcesTabProps {
  dataStatus?: ObjectTypeDataStatus;
  lastSyncedAt?: string;
}

export function DatasourcesTab({
  dataStatus,
  lastSyncedAt
}: DatasourcesTabProps) {
  const { t } = useI18n();
  const datasourcesDocUrl =
    'https://www.palantir.com/docs/foundry/object-permissioning/multi-datasource-objects';

  return (
    <div className='space-y-6'>
      <Card>
        <CardHeader className='border-border border-b pb-3'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <div className='bg-muted text-muted-foreground flex h-8 w-8 items-center justify-center rounded-md'>
                <ServerIcon className='h-4 w-4' />
              </div>
              <div>
                <CardTitle className='text-foreground text-base font-semibold'>
                  {t('Source datasource', '来源数据源')}
                </CardTitle>
                <p className='text-muted-foreground text-xs'>
                  {t(
                    'Configure the source datasource for this object type. A datasource is required but can be changed.',
                    '配置此对象类型的来源数据源。数据源是必需的，但可以更改。'
                  )}
                </p>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className='space-y-4 pt-6'>
          <div className='border-border bg-card flex items-center justify-between rounded-lg border p-3'>
            <div className='flex items-center gap-3'>
              <div className='border-border bg-background flex h-9 w-9 items-center justify-center rounded-md border'>
                <ServerIcon className='text-muted-foreground h-5 w-5' />
              </div>
              <div className='min-w-0'>
                <p className='text-foreground truncate text-sm font-medium'>
                  MySQL Connection
                </p>
                <p className='text-muted-foreground truncate font-mono text-xs'>
                  mysql://production-db.example.com:3306/ontology_db
                </p>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <Badge
                variant='outline'
                className='border-success/20 bg-success/10 text-success hover:bg-success/20'
              >
                {t('Connected', '已连接')}
              </Badge>
              <Button variant='outline' size='sm' className='h-8'>
                {t('Replace', '替换')}
              </Button>
            </div>
          </div>

          <div className='flex items-center gap-3 px-1'>
            <a
              href={datasourcesDocUrl}
              target='_blank'
              rel='noreferrer'
              className='text-primary flex items-center gap-1 text-xs font-medium hover:underline'
            >
              + {t('Add new source datasource', '添加新数据源')}
              <ArrowTopRightOnSquareIcon className='h-3 w-3' />
            </a>
            <span className='text-destructive text-xs font-medium'>
              ({t('Not implemented in Phase 1', '第一期不实现')})
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className='border-destructive/20 bg-background'>
        <CardHeader className='border-destructive/20 border-b pb-3'>
          <div className='flex items-start justify-between'>
            <div>
              <CardTitle className='text-destructive text-base font-semibold'>
                {t('Index Storage (Advanced)', '索引存储（高级版）')}
              </CardTitle>
              <p className='text-destructive/80 mt-1 text-xs'>
                {t(
                  'Index Storage is the backend service that indexes and serves searchable object data.',
                  '索引存储是后端服务，用于索引和提供可搜索的对象数据。'
                )}
              </p>
            </div>
            <Button
              variant='outline'
              size='icon'
              className='border-destructive/20 text-destructive hover:bg-destructive/10 h-8 w-8'
            >
              <ChevronDownIcon className='h-4 w-4' />
            </Button>
          </div>
        </CardHeader>
        <CardContent className='space-y-8 pt-6'>
          <div className='space-y-3'>
            <div className='flex items-start gap-2'>
              <div className='flex items-center gap-2'>
                <p className='text-destructive text-xs font-bold tracking-wide uppercase'>
                  {t('Incremental Sync Pipeline', '增量同步管道')}
                </p>
                {dataStatus && (
                  <Badge
                    variant='outline'
                    className={
                      dataStatus === 'Synced'
                        ? 'border-success/20 bg-success/10 text-success'
                        : dataStatus === 'Syncing'
                          ? 'border-info/20 bg-info/10 text-info'
                          : dataStatus === 'Failed'
                            ? 'border-destructive/20 bg-destructive/10 text-destructive'
                            : 'border-border bg-muted text-muted-foreground'
                    }
                  >
                    {dataStatus === 'Synced'
                      ? t('Synced', '已同步')
                      : dataStatus === 'Syncing'
                        ? t('Syncing', '同步中')
                        : dataStatus === 'Failed'
                          ? t('Failed', '失败')
                          : t('Not Synced', '未同步')}
                  </Badge>
                )}
                {lastSyncedAt && (
                  <span className='text-destructive/80 text-xs'>
                    {t('Last synced', '最后同步')}:{' '}
                    {new Date(lastSyncedAt).toLocaleString()}
                  </span>
                )}
                <div className='group relative'>
                  <InformationCircleIcon className='text-destructive/60 hover:text-destructive h-4 w-4 cursor-help' />
                  <div className='border-border bg-popover text-popover-foreground invisible absolute top-6 left-0 z-50 w-96 rounded-lg border p-4 shadow-md group-hover:visible'>
                    <div className='space-y-3'>
                      <div>
                        <p className='mb-1 text-xs font-semibold'>
                          {t('Logic', '逻辑')}
                        </p>
                        <p className='text-muted-foreground text-2xs leading-relaxed'>
                          {t(
                            'The system continuously monitors changes in each source datasource, calculates and outputs changelogs (additions, updates, deletions, etc.); merges changes from multiple datasources with user edits based on object primary keys, applying conflict resolution rules to determine final values; generates indexable data readable by object storage based on merged results; loads the index into object storage service for query and preview, then repeats periodically or on trigger conditions to continuously sync data changes.',
                            '系统持续监控每个来源数据源的变更，计算并输出变更日志（新增、更新、删除等）；基于对象主键合并多个数据源的变更与用户编辑，应用冲突解决规则确定最终值；基于合并结果生成对象存储可读取的可索引数据；将索引加载到对象存储服务以供查询和预览，然后定期或按触发条件重复执行，以持续同步数据变更。'
                          )}
                        </p>
                      </div>
                      <div className='border-border border-t pt-3'>
                        <p className='mb-2 text-xs font-semibold'>
                          {t('Trigger Conditions', '触发条件')}
                        </p>
                        <ul className='text-muted-foreground text-2xs list-disc space-y-1.5 pl-4'>
                          <li>
                            {t(
                              'Data source changes: New data added, updated or deleted in source datasources',
                              '数据源变更：来源数据源中新增、更新或删除了数据'
                            )}
                          </li>
                          <li>
                            {t(
                              'User edits: End users make edits to objects through applications',
                              '用户编辑：最终用户通过应用程序对对象进行了编辑'
                            )}
                          </li>
                          <li>
                            {t(
                              'Scheduled sync: Periodic execution based on configured time intervals',
                              '定时同步：基于配置的时间间隔定期执行'
                            )}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className='text-destructive/80 text-xs'>
              {t(
                'Continuously captures the latest changes from source datasources and incrementally writes to object storage, keeping object data real-time available.',
                '持续捕获来源数据源的最新变更并增量写入对象存储，让对象数据保持实时可用。'
              )}
            </p>
            <PipelineVisualization variant='live' />
          </div>

          <div className='space-y-3'>
            <div className='flex items-start gap-2'>
              <div className='flex items-center gap-2'>
                <p className='text-destructive text-xs font-bold tracking-wide uppercase'>
                  {t('Full Rebuild Pipeline', '全量重建同步管道')}
                </p>
                <div className='group relative'>
                  <InformationCircleIcon className='text-destructive/60 hover:text-destructive h-4 w-4 cursor-help' />
                  <div className='border-border bg-popover text-popover-foreground invisible absolute top-6 left-0 z-50 w-96 rounded-lg border p-4 shadow-md group-hover:visible'>
                    <div className='space-y-3'>
                      <div>
                        <p className='mb-1 text-xs font-semibold'>
                          {t('Logic', '逻辑')}
                        </p>
                        <p className='text-muted-foreground text-2xs leading-relaxed'>
                          {t(
                            "Triggered when object type definition changes (e.g., adding/modifying properties, type mapping adjustments, datasource switches) require 'recalculation based on new definition'; the system starts a rebuild task in the background, reads current full data from all source datasources and calculates corresponding changelogs; merges full rebuild results with user edits based on primary keys, handling edit data retention and migration according to conflict resolution rules; regenerates full index based on latest object type definition and completes loading and validation; after validation passes, switches the new index to the serving version, minimizing user impact during the switch.",
                            '当对象类型定义变更（如添加/修改属性、类型映射调整、数据源切换）需要“基于新定义重新计算”时触发；系统在后台启动重建任务，读取所有来源数据源的当前全量数据并计算相应的变更日志；基于主键将全量重建结果与用户编辑合并，根据冲突解决规则处理编辑数据的保留和迁移；基于最新对象类型定义重新生成全量索引并完成加载和验证；验证通过后，将新索引切换为服务版本，最大限度减少切换期间对用户的影响。'
                          )}
                        </p>
                      </div>
                      <div className='border-border border-t pt-3'>
                        <p className='mb-2 text-xs font-semibold'>
                          {t('Trigger Conditions', '触发条件')}
                        </p>
                        <div className='overflow-x-auto'>
                          <table className='text-2xs w-full text-left'>
                            <thead>
                              <tr className='border-border border-b'>
                                <th className='pb-1 font-semibold'>
                                  {t('Condition', '条件')}
                                </th>
                                <th className='pb-1 font-semibold'>
                                  {t('Description', '描述')}
                                </th>
                              </tr>
                            </thead>
                            <tbody className='text-muted-foreground'>
                              <tr className='border-border/50 border-b'>
                                <td className='py-1.5 pr-2'>
                                  {t('Add Property Type', '添加属性类型')}
                                </td>
                                <td className='py-1.5'>
                                  {t(
                                    'Add new property to Object Type',
                                    '向对象类型添加新属性'
                                  )}
                                </td>
                              </tr>
                              <tr className='border-border/50 border-b'>
                                <td className='py-1.5 pr-2'>
                                  {t('Modify Property Type', '修改属性类型')}
                                </td>
                                <td className='py-1.5'>
                                  {t(
                                    'Change data type or configuration',
                                    '更改数据类型或配置'
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <td className='py-1.5 pr-2'>
                                  {t('Replace Datasource', '替换数据源')}
                                </td>
                                <td className='py-1.5'>
                                  {t(
                                    "Switch Object Type's source",
                                    '切换对象类型的来源'
                                  )}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className='text-destructive/80 text-xs'>
              {t(
                'When object type definition or datasource structure changes, rebuilds full index in the background based on latest definition and smoothly replaces the online version.',
                '当对象类型定义或数据源结构发生变化时，按最新定义在后台重建全量索引并平滑替换线上版本。'
              )}
            </p>
            <PipelineVisualization variant='replacement' />
          </div>
        </CardContent>
      </Card>

      <div className='border-destructive/20 bg-destructive/5 space-y-4 rounded-lg border p-4'>
        <div className='flex items-center justify-between'>
          <h3 className='text-destructive text-sm font-bold'>
            {t('Phase 1 - Not Implemented', '第一期不实现')}
          </h3>
          <Badge variant='destructive'>V2</Badge>
        </div>
        <div className='grid grid-cols-2 gap-4'>
          <div className='border-destructive/20 bg-background rounded-lg border p-4'>
            <div className='flex items-center justify-between'>
              <p className='text-destructive text-xs font-semibold'>
                {t('Edits', '编辑')}
              </p>
              <span className='text-destructive/80 text-xs font-medium'>
                {t('Not in phase 1', '第一期不包含')}
              </span>
            </div>
            <p className='text-muted-foreground mt-2 text-xs'>
              {t(
                'Allow end users or applications to make edits to objects of this type.',
                '允许最终用户或应用程序编辑此类型的对象。'
              )}
            </p>
          </div>
          <div className='border-destructive/20 bg-background rounded-lg border p-4'>
            <div className='flex items-center justify-between'>
              <p className='text-destructive text-xs font-semibold'>
                {t('Health monitoring', '健康监控')}
              </p>
              <span className='text-destructive/80 text-xs font-medium'>
                {t('Not in phase 1', '第一期不包含')}
              </span>
            </div>
            <p className='text-muted-foreground mt-2 text-xs'>
              {t(
                'Monitor the health of this object type.',
                '监控此对象类型的健康状况。'
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
