'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useI18n } from '@/components/layout/LanguageProvider';
import {
  BoltIcon,
  ClockIcon,
  StarIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

type PipelineRow = {
  id: string;
  name: string;
  projectId: string;
  projectName: string;
  path: string;
  href: string;
  type: 'batch' | 'streaming';
  creator: string;
  lastEditedBy: string;
  lastViewed: string;
  favorite?: boolean;
  status?: 'running' | 'success' | 'failed' | 'pending';
};

const mockPipelines: PipelineRow[] = [
  {
    id: 'pipeline-clean-vehicle',
    name: 'Car and Issues Cleaning pipeline',
    projectId: 'gena-applied',
    projectName: '[Gena] Applied Notional Project',
    path: '/gena-applied/Car and Issues Cleaning pipeline',
    href: '/app/projects/gena-applied/pipelines/pipeline-clean-vehicle',
    type: 'batch',
    creator: 'Gena Coblentz',
    lastEditedBy: 'Gena Coblentz',
    lastViewed: 'Nov 14, 2024',
    favorite: true,
    status: 'success'
  },
  {
    id: 'pipeline-transactions',
    name: 'Transactions Processing Pipeline',
    projectId: 'gena-applied',
    projectName: '[Gena] Applied Notional Project',
    path: '/gena-applied/Transactions Processing Pipeline',
    href: '/app/projects/gena-applied/pipelines/pipeline-transactions',
    type: 'batch',
    creator: 'Gena Coblentz',
    lastEditedBy: 'Alex Chen',
    lastViewed: 'Nov 13, 2024',
    favorite: false,
    status: 'running'
  },
  {
    id: 'pipeline-realtime-analytics',
    name: 'Real-time Analytics Pipeline',
    projectId: 'data-analytics',
    projectName: 'Data Analytics Project',
    path: '/data-analytics/Real-time Analytics Pipeline',
    href: '/app/projects/data-analytics/pipelines/pipeline-realtime-analytics',
    type: 'streaming',
    creator: 'John Doe',
    lastEditedBy: 'John Doe',
    lastViewed: 'Nov 12, 2024',
    favorite: true,
    status: 'running'
  },
  {
    id: 'pipeline-customer-etl',
    name: 'Customer ETL Pipeline',
    projectId: 'customer-insights',
    projectName: 'Customer Insights',
    path: '/customer-insights/Customer ETL Pipeline',
    href: '/app/projects/customer-insights/pipelines/pipeline-customer-etl',
    type: 'batch',
    creator: 'Jane Smith',
    lastEditedBy: 'Jane Smith',
    lastViewed: 'Nov 11, 2024',
    favorite: false,
    status: 'success'
  },
  {
    id: 'pipeline-iot-stream',
    name: 'IoT Sensor Stream',
    projectId: 'data-analytics',
    projectName: 'Data Analytics Project',
    path: '/data-analytics/IoT Sensor Stream',
    href: '/app/projects/data-analytics/pipelines/pipeline-iot-stream',
    type: 'streaming',
    creator: 'John Doe',
    lastEditedBy: 'Ram Verma',
    lastViewed: 'Nov 10, 2024',
    favorite: false,
    status: 'failed'
  }
];

export default function PipelinesPage() {
  const { t } = useI18n();
  const [view, setView] = useState<'recents' | 'favorites'>('recents');
  const [pipelineType, setPipelineType] = useState<
    'all' | 'batch' | 'streaming'
  >('all');
  const [rows, setRows] = useState<PipelineRow[]>(mockPipelines);

  const filtered = useMemo(() => {
    let result = rows;

    if (view === 'favorites') {
      result = result.filter((r) => r.favorite);
    }

    if (pipelineType !== 'all') {
      result = result.filter((r) => r.type === pipelineType);
    }

    return result;
  }, [rows, view, pipelineType]);

  const batchCount = rows.filter((r) => r.type === 'batch').length;
  const streamingCount = rows.filter((r) => r.type === 'streaming').length;

  return (
    <div className='page-body'>
      <section className='page-header'>
        <div className='page-header-main'>
          <div>
            <h2 className='page-title'>{t('Pipeline Builder', '数据管道')}</h2>
            <p className='page-subtitle'>
              {t(
                'Create and manage data pipelines to transform, clean, and integrate your data.',
                '创建和管理数据管道，以转换、清理和集成您的数据。'
              )}
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className='sr-only'>
          {t('Create new pipeline', '创建新数据管道')}
        </h2>
        <div className='grid gap-4 md:grid-cols-2'>
          <Link
            href='/app/projects/gena-applied/pipelines/new?type=batch'
            className='app-card p-4 no-underline transition-colors hover:border-blue-300 hover:no-underline'
          >
            <div className='flex h-20 items-center justify-center rounded-md bg-blue-50'>
              <BoltIcon className='h-10 w-10 text-blue-500' />
            </div>
            <div className='mt-3 flex items-center justify-between'>
              <div className='text-sm font-semibold text-slate-900'>
                {t('Batch pipeline', '批量数据管道')}
              </div>
              <span className='rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700'>
                {t('Recommended', '推荐')}
              </span>
            </div>
            <p className='mt-1 text-xs text-slate-600'>
              {t(
                'Process large volumes of data at scheduled intervals. Best for ETL workflows and data transformations.',
                '按计划间隔处理大量数据。最适合 ETL 工作流和数据转换。'
              )}
            </p>
            <div className='mt-3 flex items-center gap-1 text-xs font-medium text-blue-600'>
              <span>{t('Create batch pipeline', '创建批量数据管道')}</span>
              <ArrowRightIcon className='h-3.5 w-3.5' />
            </div>
          </Link>

          <Link
            href='/app/projects/gena-applied/pipelines/new?type=streaming'
            className='app-card p-4 no-underline transition-colors hover:border-green-300 hover:no-underline'
          >
            <div className='flex h-20 items-center justify-center rounded-md bg-green-50'>
              <ClockIcon className='h-10 w-10 text-green-500' />
            </div>
            <div className='mt-3 text-sm font-semibold text-slate-900'>
              {t('Streaming pipeline', '流式数据管道')}
            </div>
            <p className='mt-1 text-xs text-slate-600'>
              {t(
                'Process data in real-time as it arrives. Best for time-sensitive scenarios and live data processing.',
                '在数据到达时实时处理。最适合时间敏感的场景和实时数据处理。'
              )}
            </p>
            <div className='mt-3 flex items-center gap-1 text-xs font-medium text-green-600'>
              <span>{t('Create streaming pipeline', '创建流式数据管道')}</span>
              <ArrowRightIcon className='h-3.5 w-3.5' />
            </div>
          </Link>
        </div>
      </section>

      <section className='app-card p-0'>
        <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
          <div className='flex items-center gap-4'>
            <div className='flex items-center gap-2 text-xs'>
              <span className='font-medium text-slate-600'>
                {t('View', '视图')}
              </span>
              <div className='flex rounded-full bg-slate-100 p-1'>
                <button
                  type='button'
                  onClick={() => setView('recents')}
                  className={`rounded-full px-3 py-1 text-[11px] ${
                    view === 'recents'
                      ? 'shadow-subtle bg-white font-semibold text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('Recents', '最近')}
                </button>
                <button
                  type='button'
                  onClick={() => setView('favorites')}
                  className={`rounded-full px-3 py-1 text-[11px] ${
                    view === 'favorites'
                      ? 'shadow-subtle bg-white font-semibold text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('Favorites', '收藏')}
                </button>
              </div>
            </div>

            <div className='flex items-center gap-2 text-xs'>
              <span className='font-medium text-slate-600'>
                {t('Type', '类型')}
              </span>
              <div className='flex rounded-full bg-slate-100 p-1'>
                <button
                  type='button'
                  onClick={() => setPipelineType('all')}
                  className={`rounded-full px-3 py-1 text-[11px] ${
                    pipelineType === 'all'
                      ? 'shadow-subtle bg-white font-semibold text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('All', '全部')} ({rows.length})
                </button>
                <button
                  type='button'
                  onClick={() => setPipelineType('batch')}
                  className={`rounded-full px-3 py-1 text-[11px] ${
                    pipelineType === 'batch'
                      ? 'shadow-subtle bg-white font-semibold text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('Batch', '批量')} ({batchCount})
                </button>
                <button
                  type='button'
                  onClick={() => setPipelineType('streaming')}
                  className={`rounded-full px-3 py-1 text-[11px] ${
                    pipelineType === 'streaming'
                      ? 'shadow-subtle bg-white font-semibold text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('Streaming', '流式')} ({streamingCount})
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className='overflow-x-auto'>
          <table className='w-full text-left text-xs'>
            <thead className='bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
              <tr>
                <th className='px-4 py-2'>{t('Pipeline', '数据管道')}</th>
                <th className='px-4 py-2'>{t('Type', '类型')}</th>
                <th className='px-4 py-2'>{t('Status', '状态')}</th>
                <th className='px-4 py-2'>{t('Creator', '创建者')}</th>
                <th className='px-4 py-2'>
                  {t('Last edited by', '最后编辑者')}
                </th>
                <th className='px-4 py-2'>{t('Last viewed', '最后查看')}</th>
                <th className='px-3 py-2' />
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-200'>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    className='px-4 py-8 text-center text-sm text-slate-600'
                    colSpan={7}
                  >
                    {t('No pipelines found', '未找到数据管道')}
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id} className='hover:bg-slate-50'>
                    <td className='px-4 py-3'>
                      <Link
                        className='font-medium text-slate-900 no-underline hover:no-underline'
                        href={row.href}
                      >
                        {row.name}
                      </Link>
                      <div className='mt-0.5 text-[11px] text-slate-500'>
                        {row.path}
                      </div>
                    </td>
                    <td className='px-4 py-3'>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          row.type === 'batch'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-green-50 text-green-700'
                        }`}
                      >
                        {row.type === 'batch'
                          ? t('Batch', '批量')
                          : t('Streaming', '流式')}
                      </span>
                    </td>
                    <td className='px-4 py-3'>
                      {row.status && (
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            row.status === 'running'
                              ? 'bg-blue-50 text-blue-700'
                              : row.status === 'success'
                                ? 'bg-green-50 text-green-700'
                                : row.status === 'failed'
                                  ? 'bg-red-50 text-red-700'
                                  : 'bg-slate-50 text-slate-700'
                          }`}
                        >
                          {row.status === 'running'
                            ? t('Running', '运行中')
                            : row.status === 'success'
                              ? t('Success', '成功')
                              : row.status === 'failed'
                                ? t('Failed', '失败')
                                : t('Pending', '待处理')}
                        </span>
                      )}
                    </td>
                    <td className='px-4 py-3 text-slate-700'>{row.creator}</td>
                    <td className='px-4 py-3 text-slate-700'>
                      {row.lastEditedBy}
                    </td>
                    <td className='px-4 py-3 text-slate-700'>
                      {row.lastViewed}
                    </td>
                    <td className='px-3 py-3'>
                      <button
                        type='button'
                        className='rounded p-1 hover:bg-slate-100'
                        aria-label={
                          row.favorite
                            ? t('Unfavorite', '取消收藏')
                            : t('Favorite', '收藏')
                        }
                        onClick={() =>
                          setRows((prev) =>
                            prev.map((r) =>
                              r.id === row.id
                                ? { ...r, favorite: !r.favorite }
                                : r
                            )
                          )
                        }
                      >
                        {row.favorite ? (
                          <StarIconSolid className='h-4 w-4 text-amber-500' />
                        ) : (
                          <StarIcon className='h-4 w-4 text-slate-400' />
                        )}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className='rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-600'>
        <div className='flex items-start gap-2'>
          <div className='mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700'>
            i
          </div>
          <div>
            {t(
              'Click "Batch pipeline" or "Streaming pipeline" above to create a new pipeline. Use the filters to view pipelines by type or favorites.',
              '点击上方的"批量数据管道"或"流式数据管道"创建新数据管道。使用筛选器按类型或收藏查看数据管道。'
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
