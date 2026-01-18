'use client';

import { useParams, useSearchParams } from 'next/navigation';
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ClockIcon,
  CubeIcon,
  DocumentDuplicateIcon,
  InformationCircleIcon,
  KeyIcon,
  LinkIcon,
  RectangleGroupIcon,
  ServerIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

import { linkTypeRows } from '@/features/ontology-manager/lib/mock-data';
import { OntologyDetailHeader } from '@/components/ontology-manager/DetailHeader';
import { PipelineVisualization } from '@/components/ontology-manager/PipelineVisualization';
import { useI18n } from '@/components/layout/LanguageProvider';
import { buildOntologyRid } from '@/lib/ontology-rid';
import { toCamelCase } from '@/lib/ontology-api-name';

const getCardinalitySides = (type: string) => {
  if (type === 'One to many') return { left: 'one', right: 'many' } as const;
  if (type === 'Many to one') return { left: 'many', right: 'one' } as const;
  if (type === 'Many to many') return { left: 'many', right: 'many' } as const;
  return { left: 'one', right: 'one' } as const;
};

export default function LinkTypeDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { t } = useI18n();

  const id = params.id as string;
  const row = linkTypeRows.find((r) => r.id === id);

  const activeTab = searchParams?.get('tab') ?? 'overview';
  const name = row?.name ?? id;
  const source = row?.source ?? '—';
  const target = row?.target ?? '—';
  const type = row?.type ?? 'One to many';
  const status = row?.status ?? 'Experimental';
  const directionLabel =
    (row?.direction ?? type) === 'Many to many'
      ? t('Many to many', '多对多')
      : (row?.direction ?? type) === 'One to many'
        ? t('One to many', '一对多')
        : (row?.direction ?? type);
  const statusLabel =
    status === 'Active'
      ? t('Active', '启用')
      : status === 'Experimental'
        ? t('Experimental', '实验性')
        : status;
  const rid = buildOntologyRid('link-type', id);
  const apiName = toCamelCase(name) || toCamelCase(id) || id;
  const baseHref = `/app/ontology-manager/link-types/${id}`;
  const datasourcesDocUrl =
    'https://www.palantir.com/docs/foundry/object-permissioning/multi-datasource-objects';
  const cardinality = getCardinalitySides(type);
  const leftIsMany = cardinality.left === 'many';
  const rightIsMany = cardinality.right === 'many';
  const leftIsOne = !leftIsMany;
  const rightIsOne = !rightIsMany;
  const oneLabel = t('One', '一');
  const manyLabel = t('Many', '多');
  const hasLabel = t('has', '有');
  const leftApiName = toCamelCase(source) || 'linkType';
  const rightApiName = toCamelCase(target) || 'linkType';
  const leftNameSummary = `${oneLabel} ${target} ${hasLabel} ${oneLabel} ${source}`;
  const leftPluralSummary = `${oneLabel} ${target} ${hasLabel} ${leftIsMany ? manyLabel : oneLabel} ${source}`;
  const rightNameSummary = `${oneLabel} ${source} ${hasLabel} ${oneLabel} ${target}`;
  const cardinalityOptionClass = (selected: boolean) =>
    selected
      ? 'border-blue-400 bg-blue-50 text-blue-700'
      : 'border-slate-200 bg-white text-slate-600';
  const cardinalityDotClass = (selected: boolean) =>
    selected ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white';

  return (
    <div className='-mx-4 -my-4 min-h-[calc(100vh-7rem)] rounded-xl border border-slate-200 bg-white shadow-sm md:-mx-6 md:-my-6'>
      <OntologyDetailHeader
        breadcrumbs={[
          { label: t('Ontology', '本体'), href: '/app/ontology-manager' },
          {
            label: t('Link Types', '连接类型'),
            href: '/app/ontology-manager#link-types'
          },
          { label: name }
        ]}
        title={name}
        subtitle={id}
        icon={<LinkIcon className='h-5 w-5 text-slate-600' />}
        statusIcon={
          status === 'Active' ? (
            <CheckCircleIcon className='h-4 w-4 text-emerald-600' />
          ) : (
            <InformationCircleIcon className='h-4 w-4 text-amber-500' />
          )
        }
        navItems={[
          {
            id: 'overview',
            label: t('Overview', '概览'),
            icon: RectangleGroupIcon,
            href: `${baseHref}?tab=overview`,
            active: activeTab === 'overview'
          },
          {
            id: 'datasources',
            label: t('Data Sources', '数据源'),
            icon: ServerIcon,
            href: `${baseHref}?tab=datasources`,
            active: activeTab === 'datasources'
          },
          {
            id: 'security',
            label: t('Security', '安全性'),
            icon: ShieldCheckIcon,
            disabled: true
          },
          {
            id: 'usage',
            label: t('Usage', '用量'),
            icon: ChartBarIcon,
            disabled: true
          },
          {
            id: 'history',
            label: t('History', '历史'),
            icon: ClockIcon,
            disabled: true
          }
        ]}
      />

      <section className='bg-slate-50'>
        <div className='mx-auto w-full max-w-none px-6 py-6'>
          {activeTab === 'datasources' ? (
            <div className='space-y-4'>
              <div className='app-card p-4'>
                <header className='mb-3 flex items-center justify-between border-b border-slate-200 pb-2'>
                  <div className='flex items-center gap-2'>
                    <div className='flex h-5 w-5 items-center justify-center rounded bg-slate-100'>
                      <ServerIcon className='h-3.5 w-3.5 text-slate-600' />
                    </div>
                    <div>
                      <p className='text-xs font-semibold text-slate-900'>
                        {t('Source Data Source', '来源数据源')}
                      </p>
                      <p className='text-[11px] text-slate-500'>
                        {t(
                          'Configure the source data source for this object type. A data source is required but can be changed.',
                          '配置此对象类型的来源数据源。数据源是必需的，但可以更改。'
                        )}
                      </p>
                    </div>
                  </div>
                </header>

                <div className='space-y-3'>
                  <div className='flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2'>
                    <div className='flex items-center gap-3'>
                      <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100'>
                        <ServerIcon className='h-4 w-4 text-slate-600' />
                      </div>
                      <div className='min-w-0'>
                        <p className='truncate text-xs font-semibold text-slate-900'>
                          MySQL Connection
                        </p>
                        <p className='truncate text-[11px] text-slate-500'>
                          mysql://production-db.example.com:3306/ontology_db
                        </p>
                      </div>
                    </div>
                    <div className='flex items-center gap-2'>
                      <button className='rounded border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                        {t('Replace', '替换')}
                      </button>
                    </div>
                  </div>

                  <div className='flex items-center gap-3'>
                    <a
                      href={datasourcesDocUrl}
                      target='_blank'
                      rel='noreferrer'
                      className='text-brand hover:text-brand/80 flex items-center gap-1 text-xs font-medium'
                    >
                      + {t('Add new source data source', '添加新的来源数据源')}
                      <ArrowTopRightOnSquareIcon className='h-3 w-3' />
                    </a>
                    <span className='text-xs font-medium text-red-600'>
                      （{t('Not implemented in Phase 1', '第一期不实现')}）
                    </span>
                  </div>
                </div>
              </div>

              <div className='app-card space-y-4 p-4'>
                <header className='flex items-start justify-between border-b border-slate-200 pb-2'>
                  <div>
                    <p className='text-xs font-semibold text-slate-900'>
                      {t('Index Storage', '索引存储')}
                    </p>
                    <p className='mt-1 text-[11px] text-slate-500'>
                      {t(
                        'Index storage is a backend service for indexing and providing searchable object data.',
                        '索引存储是后端服务，用于索引和提供可搜索的对象数据。'
                      )}
                    </p>
                  </div>
                </header>

                <div className='flex items-center justify-center py-6'>
                  <div className='flex items-center gap-4'>
                    <div className='flex flex-col items-center gap-2'>
                      <div className='flex h-12 w-12 items-center justify-center rounded-lg border-2 border-blue-500 bg-blue-50'>
                        <ServerIcon className='h-6 w-6 text-blue-600' />
                      </div>
                      <span className='text-xs font-medium text-slate-700'>
                        {t('Data Source', '数据源')}
                      </span>
                    </div>

                    <div className='flex items-center'>
                      <div className='h-0.5 w-32 bg-slate-300'></div>
                      <ArrowRightIcon className='-ml-2 h-5 w-5 text-slate-400' />
                    </div>

                    <div className='flex flex-col items-center gap-2'>
                      <div className='flex h-12 w-12 items-center justify-center rounded-lg border-2 border-emerald-500 bg-emerald-50'>
                        <CubeIcon className='h-6 w-6 text-emerald-600' />
                      </div>
                      <span className='text-xs font-medium text-slate-700'>
                        {t('Index Storage', '索引存储')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className='space-y-4 rounded-lg border-2 border-red-300 bg-red-50/50 p-4'>
                <div className='flex items-center justify-between'>
                  <h3 className='text-sm font-bold text-red-700'>
                    {t('Not implemented in Phase 1', '第一期不实现')}
                  </h3>
                  <span className='rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white'>
                    V2
                  </span>
                </div>

                <div className='app-card space-y-4 border-red-200 bg-white p-4'>
                  <header className='flex items-start justify-between border-b border-red-200 pb-2'>
                    <div>
                      <p className='text-xs font-semibold text-red-700'>
                        {t('Index Storage (Advanced)', '索引存储（高级版）')}
                      </p>
                      <p className='mt-1 text-[11px] text-red-600'>
                        {t(
                          'Index storage is a backend service for indexing and providing searchable object data.',
                          '索引存储是后端服务，用于索引和提供可搜索的对象数据。'
                        )}
                      </p>
                    </div>
                    <button className='flex h-7 w-7 items-center justify-center rounded border border-red-200 bg-white text-red-500 hover:bg-red-50'>
                      <ChevronDownIcon className='h-4 w-4' />
                    </button>
                  </header>

                  <div className='space-y-3 text-xs'>
                    <div>
                      <div className='flex items-center gap-2'>
                        <p className='text-[11px] font-semibold tracking-wide text-red-600 uppercase'>
                          {t('Incremental Sync Pipeline', '增量同步管道')}
                        </p>
                        <button
                          className='group relative flex h-4 w-4 items-center justify-center'
                          title={t('View details', '查看详情')}
                        >
                          <InformationCircleIcon className='h-4 w-4 text-red-400 hover:text-red-600' />
                          <div className='invisible absolute top-5 left-0 z-50 w-[480px] rounded-lg border border-slate-200 bg-white p-4 shadow-lg group-hover:visible'>
                            <div className='space-y-3'>
                              <div>
                                <p className='mb-1 text-xs font-semibold text-slate-900'>
                                  {t('Logic', '逻辑')}
                                </p>
                                <p className='text-[11px] leading-relaxed text-slate-600'>
                                  {t(
                                    'The system continuously monitors changes in each source data source, first calculates and produces change logs (additions, updates, deletions, etc.); merges changes from multiple data sources with user edits by object primary key, and determines final values according to conflict rules; generates index data readable by object storage based on merged results; loads indexes into object storage service and provides queries and previews externally, then repeats execution periodically or by trigger conditions to continuously catch up with data changes.',
                                    '系统持续监听每个来源数据源的变化，先计算并产出变更日志（新增、更新、删除等）；将多个数据源的变更与用户编辑按对象主键进行合并，并按冲突规则确定最终值；基于合并后的结果生成对象存储可读取的索引数据；将索引加载到对象存储服务并对外提供查询与预览，随后按周期或触发条件重复执行以持续追平数据变化。'
                                  )}
                                </p>
                              </div>
                              <div className='border-t border-slate-200 pt-3'>
                                <p className='mb-2 text-xs font-semibold text-slate-900'>
                                  {t('Trigger Conditions', '触发条件')}
                                </p>
                                <ul className='space-y-1.5 text-[11px] text-slate-600'>
                                  <li className='flex items-start gap-2'>
                                    <span className='mt-0.5 text-slate-400'>
                                      •
                                    </span>
                                    <span>
                                      {t(
                                        'Data source changes: new data added, updated, or deleted in source data sources',
                                        '数据源变更：来源数据源中有新数据添加、更新或删除'
                                      )}
                                    </span>
                                  </li>
                                  <li className='flex items-start gap-2'>
                                    <span className='mt-0.5 text-slate-400'>
                                      •
                                    </span>
                                    <span>
                                      {t(
                                        'User edits: end users edit objects through applications',
                                        '用户编辑：终端用户通过应用程序对对象进行编辑'
                                      )}
                                    </span>
                                  </li>
                                  <li className='flex items-start gap-2'>
                                    <span className='mt-0.5 text-slate-400'>
                                      •
                                    </span>
                                    <span>
                                      {t(
                                        'Scheduled sync: execute periodically at configured time intervals',
                                        '定时同步：按配置的时间间隔周期性执行'
                                      )}
                                    </span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </button>
                      </div>
                      <p className='mt-1 text-[11px] text-red-600'>
                        {t(
                          'Continuously capture the latest changes from source data sources and incrementally write to object storage, keeping object data available in real-time.',
                          '持续捕获来源数据源的最新变更并增量写入对象存储，让对象数据保持实时可用。'
                        )}
                      </p>
                    </div>
                    <PipelineVisualization variant='live' />
                  </div>

                  <div className='space-y-3 text-xs'>
                    <div>
                      <div className='flex items-center gap-2'>
                        <p className='text-[11px] font-semibold tracking-wide text-red-600 uppercase'>
                          {t('Full Rebuild Sync Pipeline', '全量重建同步管道')}
                        </p>
                        <button
                          className='group relative flex h-4 w-4 items-center justify-center'
                          title={t('View details', '查看详情')}
                        >
                          <InformationCircleIcon className='h-4 w-4 text-red-400 hover:text-red-600' />
                          <div className='invisible absolute top-5 left-0 z-50 w-[480px] rounded-lg border border-slate-200 bg-white p-4 shadow-lg group-hover:visible'>
                            <div className='space-y-3'>
                              <div>
                                <p className='mb-1 text-xs font-semibold text-slate-900'>
                                  {t('Logic', '逻辑')}
                                </p>
                                <p className='text-[11px] leading-relaxed text-slate-600'>
                                  {t(
                                    'Triggered when object type definition changes (e.g., adding/modifying properties, type mapping adjustments, data source switching, etc.) require recalculation according to new definitions; the system starts a rebuild task in the background, reads current full data from each source data source and calculates corresponding change logs; merges full rebuild results with user edits by primary key, and handles retention and migration of edited data according to conflict rules; regenerates full indexes based on latest object type definitions and completes loading and validation; after validation passes, switches new indexes to external service version, making the switching process as transparent as possible to users.',
                                    '当检测到对象类型定义变化（例如新增/修改属性、类型映射调整、数据源切换等）需要「按新定义重算」时触发；系统在后台启动重建任务，读取各来源数据源的当前全量数据并计算对应的变更日志；将全量重建结果与用户编辑按主键合并，并按冲突规则处理编辑数据的保留与迁移；基于最新对象类型定义重新生成全量索引并完成加载与校验；校验通过后将新索引切换为对外服务版本，尽量做到切换过程对用户无感知。'
                                  )}
                                </p>
                              </div>
                              <div className='border-t border-slate-200 pt-3'>
                                <p className='mb-2 text-xs font-semibold text-slate-900'>
                                  {t('Trigger Conditions', '触发条件')}
                                </p>
                                <div className='overflow-x-auto'>
                                  <table className='w-full text-[11px]'>
                                    <thead>
                                      <tr className='border-b border-slate-200'>
                                        <th className='py-1 pr-3 text-left font-semibold whitespace-nowrap text-slate-700'>
                                          {t('Trigger Condition', '触发条件')}
                                        </th>
                                        <th className='py-1 text-left font-semibold text-slate-700'>
                                          {t('Description', '说明')}
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody className='text-slate-600'>
                                      <tr className='border-b border-slate-100'>
                                        <td className='py-1.5 pr-3 whitespace-nowrap'>
                                          {t(
                                            'Add property type',
                                            '添加属性类型'
                                          )}
                                        </td>
                                        <td className='py-1.5'>
                                          {t(
                                            'Add new property on Object Type',
                                            '在Object Type上新增属性'
                                          )}
                                        </td>
                                      </tr>
                                      <tr className='border-b border-slate-100'>
                                        <td className='py-1.5 pr-3 whitespace-nowrap'>
                                          {t(
                                            'Modify property type',
                                            '修改属性类型'
                                          )}
                                        </td>
                                        <td className='py-1.5'>
                                          {t(
                                            'Change data type or configuration of existing property',
                                            '改变现有属性的数据类型或配置'
                                          )}
                                        </td>
                                      </tr>
                                      <tr>
                                        <td className='py-1.5 pr-3 whitespace-nowrap'>
                                          {t(
                                            'Replace data source',
                                            '替换数据源'
                                          )}
                                        </td>
                                        <td className='py-1.5'>
                                          {t(
                                            'Replace the source data source of Object Type with another data source',
                                            '将Object Type的来源数据源更换为其他数据源'
                                          )}
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          </div>
                        </button>
                      </div>
                      <p className='mt-1 text-[11px] text-red-600'>
                        {t(
                          'When object type definitions or data source structures change, rebuild full indexes in the background according to the latest definitions and smoothly replace the online version.',
                          '当对象类型定义或数据源结构发生变化时，按最新定义在后台重建全量索引并平滑替换线上版本。'
                        )}
                      </p>
                    </div>
                    <PipelineVisualization variant='replacement' />
                  </div>
                </div>

                <div className='app-card border-red-200 bg-white p-4'>
                  <header className='mb-3 flex items-center justify-between border-b border-red-200 pb-2'>
                    <p className='text-xs font-semibold text-red-700'>
                      {t('Edit', '编辑')}
                    </p>
                    <span className='text-[11px] font-semibold text-red-600'>
                      {t('Not implemented in Phase 1', '第一期不实现')}
                    </span>
                  </header>
                  <div className='space-y-3 text-xs text-red-700'>
                    <div className='flex items-center justify-between rounded-lg border border-red-200 bg-white/70 px-3 py-2'>
                      <div>
                        <p className='font-medium text-red-700'>
                          {t('Allow editing', '允许编辑')}
                        </p>
                        <p className='text-[11px] text-red-500'>
                          {t(
                            'Allow end users or applications to edit objects of this type.',
                            '允许最终用户或应用程序编辑此类型的对象。'
                          )}
                          <span className='ml-2 text-[11px] text-red-500'>
                            {t(
                              'Phase 1 defaults to allowing editing, cannot be disabled',
                              '第一期默认允许编辑，不支持关闭'
                            )}
                          </span>
                        </p>
                      </div>
                      <button className='relative inline-flex h-5 w-9 cursor-not-allowed items-center rounded-full bg-red-300'>
                        <span className='inline-block h-4 w-4 translate-x-4 rounded-full bg-white shadow' />
                      </button>
                    </div>
                    <div className='rounded-lg border border-red-200 bg-white/70 px-3 py-2'>
                      <p className='font-medium text-red-700'>
                        {t('Track user edit history', '跟踪用户编辑历史')}
                      </p>
                      <p className='mt-1 text-[11px] text-red-500'>
                        {t(
                          'Record user edits to objects of this type and display these logs in the edit history component.',
                          '记录用户对此类型对象的编辑，并在编辑历史组件中显示这些日志。'
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div className='app-card border-red-200 bg-white p-4'>
                  <div className='rounded-lg border border-red-200 bg-white px-4 py-3'>
                    <div className='flex items-center justify-between text-xs font-semibold text-red-700'>
                      <span>{t('Health Monitoring', '健康监控')}</span>
                      <span className='text-[11px] font-semibold text-red-600'>
                        {t('Not implemented in Phase 1', '第一期不实现')}
                      </span>
                    </div>
                    <div className='mt-3 space-y-2 text-xs'>
                      <p className='text-[10px] font-semibold tracking-wide text-red-400 uppercase'>
                        {t('Object Type', '对象类型')}
                      </p>
                      <div className='flex items-center gap-2 text-xs font-medium text-red-700'>
                        <span className='flex h-4 w-4 items-center justify-center rounded bg-red-100 text-red-600'>
                          <LinkIcon className='h-3 w-3' />
                        </span>
                        <span>{name}</span>
                      </div>
                      <button className='mt-3 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-md bg-red-300 px-3 py-2 text-xs font-semibold text-white shadow-sm'>
                        {t(
                          'Monitor health of this object type',
                          '监控此对象类型的健康状况'
                        )}
                        <ArrowTopRightOnSquareIcon className='h-3.5 w-3.5' />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className='space-y-4'>
              <div className='grid grid-cols-1 gap-4 lg:grid-cols-[1fr,280px] lg:items-stretch'>
                <div className='rounded-lg border border-gray-200 bg-white p-4'>
                  <div className='grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-x-10'>
                    <div>
                      <span className='text-gray-500'>
                        {t('Link Type Name', '连接类型名称')}
                      </span>
                      <span className='mx-2'>:</span>
                      <span className='text-gray-900'>{name}</span>
                    </div>

                    <div>
                      <span className='text-gray-500'>
                        {t('Direction', '方向')}
                      </span>
                      <span className='mx-2'>:</span>
                      <span className='text-gray-900'>{directionLabel}</span>
                    </div>

                    <div className='min-w-0'>
                      <span className='text-gray-500'>
                        {t('Ontology', '本体')}
                      </span>
                      <span className='mx-2'>:</span>
                      <span className='truncate text-gray-900'>
                        Ontologize Public Ontology
                      </span>
                    </div>

                    <div>
                      <span className='text-gray-500'>
                        {t('API Name', 'API 名称')}
                      </span>
                      <span className='mx-2'>:</span>
                      <span className='font-mono text-gray-900'>{apiName}</span>
                    </div>

                    <div className='flex min-w-0 items-center gap-2'>
                      <span className='text-gray-500'>RID</span>
                      <span className='text-gray-400'>:</span>
                      <div className='flex min-w-0 flex-1 items-center gap-1'>
                        <span
                          className='max-w-[220px] min-w-0 flex-1 truncate font-mono text-gray-900'
                          title={rid}
                        >
                          {rid}
                        </span>
                        <button
                          type='button'
                          className='rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                          title={t('Copy RID', '复制 RID')}
                          aria-label={t('Copy RID', '复制 RID')}
                        >
                          <DocumentDuplicateIcon className='h-4 w-4' />
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className='text-gray-500'>
                        {t('Created At', '创建时间')}
                      </span>
                      <span className='mx-2'>:</span>
                      <span className='text-gray-900'>—</span>
                    </div>

                    <div>
                      <span className='text-gray-500'>
                        {t('Last Modified', '最后修改')}
                      </span>
                      <span className='mx-2'>:</span>
                      <span className='text-gray-900'>—</span>
                    </div>

                    <div>
                      <span className='text-gray-500'>
                        {t('Data Updated', '数据更新')}
                      </span>
                      <span className='mx-2'>:</span>
                      <span className='text-gray-900'>—</span>
                    </div>

                    <div>
                      <span className='text-gray-500'>
                        {t('Notes', '备注')}
                      </span>
                      <span className='mx-2'>:</span>
                      <button className='text-blue-600 hover:text-blue-700'>
                        {t('Add notes...', '添加备注...')}
                      </button>
                    </div>
                  </div>
                </div>

                <div className='h-full rounded-lg border border-red-200 bg-red-50 p-4'>
                  <p className='text-xs font-semibold text-red-700'>
                    {t('Not implemented in Phase 1', '第一期不实现')}
                  </p>

                  <div className='mt-3 space-y-3 text-sm'>
                    <div>
                      <span className='text-red-700'>
                        {t('Visibility', '可见性')}
                      </span>
                      <span className='mx-2 text-red-300'>:</span>
                      <span className='text-gray-900'>
                        {t('Normal', '正常')}
                      </span>
                    </div>

                    <div>
                      <span className='text-red-700'>
                        {t('Status', '状态')}
                      </span>
                      <span className='text-red-300'>:</span>
                      <span className='text-gray-900'>{statusLabel}</span>
                    </div>

                    <div>
                      <span className='text-red-700'>{t('Edit', '编辑')}</span>
                      <span className='text-red-300'>:</span>
                      <span className='inline-flex items-center rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700'>
                        {t('Disabled', '禁用')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className='grid gap-4 lg:grid-cols-2'>
                <div className='app-card p-4'>
                  <div className='flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2'>
                    <div className='flex items-center gap-2'>
                      <span className='flex h-6 w-6 items-center justify-center rounded bg-blue-50 text-blue-700'>
                        <CubeIcon className='h-4 w-4' />
                      </span>
                      <span className='text-sm font-semibold text-slate-900'>
                        {source}
                      </span>
                    </div>
                    <span className='rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700'>
                      {statusLabel}
                    </span>
                  </div>

                  <div className='mt-4 space-y-4 text-sm text-slate-700'>
                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-xs font-semibold text-slate-500'>
                        <span>{t('Cardinality', '基数')}</span>
                        <InformationCircleIcon className='h-4 w-4 text-slate-300' />
                      </div>
                      <div className='grid grid-cols-2 gap-2'>
                        <div
                          className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold ${cardinalityOptionClass(leftIsOne)}`}
                        >
                          <span
                            className={`h-3 w-3 rounded-full border ${cardinalityDotClass(leftIsOne)}`}
                          />
                          {oneLabel}
                        </div>
                        <div
                          className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold ${cardinalityOptionClass(leftIsMany)}`}
                        >
                          <span
                            className={`h-3 w-3 rounded-full border ${cardinalityDotClass(leftIsMany)}`}
                          />
                          {manyLabel}
                        </div>
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-xs font-semibold text-slate-500'>
                        <span>{t('Foreign key', '外键')}</span>
                        <InformationCircleIcon className='h-4 w-4 text-slate-300' />
                      </div>
                      <div className='flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700'>
                        <span className='truncate'>
                          {t('Choose a property', '选择一个属性')}
                        </span>
                        <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <label className='block text-xs font-semibold text-slate-500'>
                        {t('Name', '名称')}
                      </label>
                      <div className='flex items-center rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700'>
                        <span className='flex-1 truncate'>{source}</span>
                        <button className='text-slate-400'>x</button>
                      </div>
                      <div className='rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600'>
                        {leftNameSummary}
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <label className='block text-xs font-semibold text-slate-500'>
                        {t('Plural name', '复数名称')}
                      </label>
                      <div className='flex items-center rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700'>
                        <span className='flex-1 truncate'>{source}</span>
                        <button className='text-slate-400'>x</button>
                      </div>
                      <div className='rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600'>
                        {leftPluralSummary}
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-xs font-semibold text-slate-500'>
                        <span>{t('Visibility', '可见性')}</span>
                        <InformationCircleIcon className='h-4 w-4 text-slate-300' />
                      </div>
                      <div className='flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700'>
                        <span className='font-semibold'>
                          {t('Normal', '正常')}
                        </span>
                        <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <label className='block text-xs font-semibold text-slate-500'>
                        {t('API name', 'API 名称')}
                      </label>
                      <div className='rounded-md border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-700'>
                        {leftApiName}
                      </div>
                      <div className='rounded-md border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-600'>
                        {`${rightApiName}.${leftApiName}.all()`}
                      </div>
                    </div>
                  </div>
                </div>

                <div className='app-card p-4'>
                  <div className='flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2'>
                    <div className='flex items-center gap-2'>
                      <span className='flex h-6 w-6 items-center justify-center rounded bg-emerald-50 text-emerald-700'>
                        <CubeIcon className='h-4 w-4' />
                      </span>
                      <span className='text-sm font-semibold text-slate-900'>
                        {target}
                      </span>
                    </div>
                    <span className='rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700'>
                      {statusLabel}
                    </span>
                  </div>

                  <div className='mt-4 space-y-4 text-sm text-slate-700'>
                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-xs font-semibold text-slate-500'>
                        <span>{t('Cardinality', '基数')}</span>
                        <InformationCircleIcon className='h-4 w-4 text-slate-300' />
                      </div>
                      <div className='grid grid-cols-2 gap-2'>
                        <div
                          className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold ${cardinalityOptionClass(rightIsOne)}`}
                        >
                          <span
                            className={`h-3 w-3 rounded-full border ${cardinalityDotClass(rightIsOne)}`}
                          />
                          {oneLabel}
                        </div>
                        <div
                          className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold ${cardinalityOptionClass(rightIsMany)}`}
                        >
                          <span
                            className={`h-3 w-3 rounded-full border ${cardinalityDotClass(rightIsMany)}`}
                          />
                          {manyLabel}
                        </div>
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-xs font-semibold text-slate-500'>
                        <span>{t('Primary key', '主键')}</span>
                        <InformationCircleIcon className='h-4 w-4 text-slate-300' />
                      </div>
                      <div className='flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700'>
                        <div className='flex items-center gap-2'>
                          <KeyIcon className='h-4 w-4 text-slate-500' />
                          <span className='truncate'>
                            {t('Flight Id', '航班 Id')}
                          </span>
                        </div>
                        <span className='rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700'>
                          {statusLabel}
                        </span>
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <label className='block text-xs font-semibold text-slate-500'>
                        {t('Name', '名称')}
                      </label>
                      <div className='flex items-center rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700'>
                        <span className='flex-1 truncate'>{target}</span>
                        <button className='text-slate-400'>x</button>
                      </div>
                      <div className='rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600'>
                        {rightNameSummary}
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-xs font-semibold text-slate-500'>
                        <span>{t('Visibility', '可见性')}</span>
                        <InformationCircleIcon className='h-4 w-4 text-slate-300' />
                      </div>
                      <div className='flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700'>
                        <span className='font-semibold'>
                          {t('Normal', '正常')}
                        </span>
                        <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <label className='block text-xs font-semibold text-slate-500'>
                        {t('API name', 'API 名称')}
                      </label>
                      <div className='rounded-md border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-700'>
                        {rightApiName}
                      </div>
                      <div className='rounded-md border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-600'>
                        {`${leftApiName}.${rightApiName}.get()`}
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-xs font-semibold text-slate-500'>
                        <span>{t('Type classes', '类型类别')}</span>
                        <InformationCircleIcon className='h-4 w-4 text-slate-300' />
                      </div>
                      <div className='flex items-center justify-center rounded-md border border-dashed border-slate-300 bg-white px-3 py-2 text-xs text-slate-500'>
                        + {t('Add new type class', '添加新的类型类别')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
