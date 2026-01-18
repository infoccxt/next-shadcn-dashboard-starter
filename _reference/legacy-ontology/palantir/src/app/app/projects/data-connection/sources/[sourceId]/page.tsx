'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useI18n } from '@/components/layout/LanguageProvider';

export default function DataConnectionSourceOverviewPage() {
  const { t } = useI18n();
  const params = useParams<{ sourceId: string }>();
  const router = useRouter();
  const sourceId = params?.sourceId ?? 'source';

  const handleCreateBatchSync = () => {
    router.push(`/app/projects/data-connection/sources/${sourceId}/explore`);
  };

  const handleCreateVirtualTable = () => {
    router.push(
      `/app/projects/data-connection/sources/${sourceId}/virtual-tables`
    );
  };

  const handleCreateFileExport = () => {
    router.push(
      `/app/projects/data-connection/sources/${sourceId}/connection-settings`
    );
  };
  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-[1fr,360px] lg:items-stretch'>
        <div className='rounded-lg border border-gray-200 bg-white p-4'>
          <div className='grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-x-10'>
            <div>
              <span className='text-gray-500'>
                {t('Source name', '数据源名称')}
              </span>
              <span className='mx-2'>:</span>
              <span className='text-gray-900'>
                [Taylor] Data Connection Lesson AWS S3
              </span>
            </div>
            <div>
              <span className='text-gray-500'>
                {t('Source type', '数据源类型')}
              </span>
              <span className='mx-2'>:</span>
              <span className='text-gray-900'>S3</span>
            </div>
            <div className='min-w-0'>
              <span className='text-gray-500'>
                {t('Parent folder', '父文件夹')}
              </span>
              <span className='mx-2'>:</span>
              <span className='truncate text-gray-900'>
                [Taylor] Data Connection Lesson
              </span>
            </div>
            <div>
              <span className='text-gray-500'>{t('API Name', 'API 名称')}</span>
              <span className='mx-2'>:</span>
              <span className='text-gray-900'>—</span>
            </div>
            <div className='min-w-0'>
              <span className='text-gray-500'>{t('Source RID', '源 RID')}</span>
              <span className='mx-2'>:</span>
              <span className='truncate font-mono text-gray-900'>
                ri.magritte.source.378fb0b5-
              </span>
            </div>
            <div>
              <span className='text-gray-500'>{t('Runtime', '运行时')}</span>
              <span className='mx-2'>:</span>
              <span className='text-gray-900'>
                {t('Direct connection', '直连模式')}
              </span>
            </div>
          </div>
        </div>

        <div className='h-full rounded-lg border border-red-200 bg-red-50 p-4'>
          <p className='text-xs font-semibold text-red-700'>
            {t('Not in phase 1', '第一期不实现')}
          </p>
          <div className='mt-3 space-y-3 text-sm'>
            <div>
              <span className='text-red-700'>{t('Tags', '标签')}</span>
              <span className='mx-2 text-red-300'>:</span>
              <span className='text-gray-900'>{t('Add tags', '添加标签')}</span>
            </div>
            <div>
              <span className='text-red-700'>{t('Description', '描述')}</span>
              <span className='mx-2 text-red-300'>:</span>
              <span className='text-gray-900'>
                {t('Enter description...', '输入描述...')}
              </span>
            </div>
            <div>
              <span className='text-red-700'>
                {t('Access requirements', '访问要求')}
              </span>
              <span className='mx-2 text-red-300'>:</span>
              <span className='text-gray-900'>1</span>
            </div>
            <div>
              <span className='text-red-700'>
                {t('Output folder', '输出文件夹')}
              </span>
              <span className='mx-2 text-red-300'>:</span>
              <span className='text-gray-900'>raw</span>
            </div>
            <div>
              <span className='text-red-700'>{t('Created by', '创建者')}</span>
              <span className='mx-2 text-red-300'>:</span>
              <span className='text-gray-900'>tgw@learnpalantir.com</span>
            </div>
            <div>
              <span className='text-red-700'>
                {t('Last modified by', '最后修改者')}
              </span>
              <span className='mx-2 text-red-300'>:</span>
              <span className='text-gray-900'>tgw@learnpalantir.com</span>
            </div>
            <div>
              <span className='text-red-700'>
                {t('Last modified', '最后修改')}
              </span>
              <span className='mx-2 text-red-300'>:</span>
              <span className='text-gray-900'>2 分钟前</span>
            </div>
          </div>
        </div>
      </div>

      <div className='grid gap-6 lg:grid-cols-[1fr_320px]'>
        <div className='space-y-4'>
          <section className='rounded-lg border border-slate-200 bg-white p-4'>
            <div className='flex items-center justify-between'>
              <div>
                <div className='text-sm font-semibold text-slate-900'>
                  {t('Virtual tables', '虚拟表')}
                </div>
                <div className='text-xs text-slate-600'>
                  {t(
                    'Virtual tables allow you to query tables without ingesting them.',
                    '虚拟表允许在不摄取数据的情况下查询表。'
                  )}
                </div>
              </div>
              <button
                onClick={handleCreateVirtualTable}
                className='text-brand text-xs font-medium hover:underline'
              >
                {t('+ Create virtual table', '+ 创建虚拟表')}
              </button>
            </div>

            <div className='mt-4 text-xs'>
              <div className='grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1fr)] gap-3 border-b border-slate-200 px-1 pb-2 font-semibold text-slate-700'>
                <div>{t('Name', '名称')}</div>
                <div>{t('Source Table', '源表')}</div>
                <div className='text-right'>{t('Status', '状态')}</div>
              </div>

              <div className='grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1fr)] items-center gap-3 px-1 pt-3 text-slate-700'>
                <Link
                  href={`/app/projects/data-connection/sources/${sourceId}/virtual-tables`}
                  className='text-brand truncate text-xs font-medium hover:underline'
                >
                  vt_live_gate_entry
                </Link>
                <div className='truncate text-xs text-slate-600'>
                  PARK.GATE_LOGS
                </div>
                <div className='flex justify-end'>
                  <span className='inline-flex items-center rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700'>
                    {t('Active', '运行中')}
                  </span>
                </div>
              </div>

              <div className='grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1fr)] items-center gap-3 px-1 pt-3 text-slate-700'>
                <Link
                  href={`/app/projects/data-connection/sources/${sourceId}/virtual-tables`}
                  className='text-brand truncate text-xs font-medium hover:underline'
                >
                  vt_ride_wait_times
                </Link>
                <div className='truncate text-xs text-slate-600'>
                  PARK.RIDE_SENSORS
                </div>
                <div className='flex justify-end'>
                  <span className='inline-flex items-center rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700'>
                    {t('Active', '运行中')}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className='rounded-lg border border-red-200 bg-red-50/50 p-4'>
            <div className='flex items-center justify-between'>
              <div>
                <div className='text-sm font-semibold text-red-700'>
                  {t('Batch syncs', '批量同步任务')}
                </div>
                <div className='text-xs text-red-600'>
                  {t(
                    'Batch syncs allow scheduled snapshot or incremental syncs to datasets.',
                    '批量同步任务允许按计划对数据集进行快照或增量同步。'
                  )}
                </div>
              </div>
              <button
                onClick={handleCreateBatchSync}
                className='cursor-not-allowed text-xs font-medium text-red-400'
                disabled
              >
                {t('Not in phase 1', '第一期不实现')}
              </button>
            </div>

            <div className='mt-4 text-xs text-red-600/90'>
              <div className='grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)] gap-3 border-b border-red-200 px-1 pb-2 font-semibold'>
                <div>{t('Name', '名称')}</div>
                <div>{t('Dataset', '数据集')}</div>
                <div>{t('Build status', '构建状态')}</div>
                <div className='text-right'>{t('Next run', '下次运行')}</div>
              </div>

              <div className='grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)] items-center gap-3 px-1 pt-3'>
                <span className='truncate text-xs'>
                  Sync for plant_downtime_new.csv
                </span>
                <span className='truncate text-xs'>plant_downtime_new.csv</span>
                <div className='flex items-center gap-2 text-xs'>
                  <span className='inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-100 text-[10px] text-red-500'>
                    ✓
                  </span>
                  <div>
                    <div className='font-medium'>{t('Succeeded', '成功')}</div>
                    <div className='text-[11px] text-red-500/80'>
                      {t('1 of 1 job succeeded', '1/1 任务成功')}
                    </div>
                  </div>
                </div>
                <div className='flex justify-end'>
                  <span className='inline-flex items-center rounded border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-600'>
                    {t('Manual', '手动')}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className='rounded-lg border border-red-200 bg-red-50/50 p-4'>
            <div className='flex items-center justify-between'>
              <div>
                <div className='text-sm font-semibold text-red-700'>
                  {t('File exports', '文件导出')}
                </div>
                <div className='text-xs text-red-600'>
                  {t(
                    'File exports allow you to write datasets to an external system.',
                    '文件导出允许将数据集写入外部系统。'
                  )}
                </div>
              </div>
              <button
                onClick={handleCreateFileExport}
                className='cursor-not-allowed text-xs font-medium text-red-400'
                disabled
              >
                {t('Not in phase 1', '第一期不实现')}
              </button>
            </div>

            <div className='mt-4 text-xs text-red-600/90'>
              <div className='grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)] gap-3 border-b border-red-200 px-1 pb-2 font-semibold'>
                <div>{t('Name', '名称')}</div>
                <div>{t('Dataset', '数据集')}</div>
                <div>{t('Status', '状态')}</div>
                <div className='text-right'>{t('Last run', '最后运行')}</div>
              </div>

              <div className='grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)] items-center gap-3 px-1 pt-3'>
                <span className='truncate text-xs'>
                  Export daily_revenue_report
                </span>
                <span className='truncate text-xs'>daily_revenue_clean</span>
                <div className='flex items-center gap-2 text-xs'>
                  <CheckCircle2 className='h-4 w-4 text-red-400' />
                  <div>
                    <div className='font-medium'>{t('Succeeded', '成功')}</div>
                  </div>
                </div>
                <div className='flex justify-end'>
                  <span className='text-xs'>
                    {t('2 hours ago', '2 小时前')}
                  </span>
                </div>
              </div>

              <div className='grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)] items-center gap-3 px-1 pt-3'>
                <span className='truncate text-xs'>
                  Write-back: VIP Segments
                </span>
                <span className='truncate text-xs'>vip_customers_v2</span>
                <div className='flex items-center gap-2 text-xs'>
                  <Loader2 className='h-4 w-4 text-red-400' />
                  <div>
                    <div className='font-medium'>{t('Running', '运行中')}</div>
                  </div>
                </div>
                <div className='flex justify-end'>
                  <span className='text-xs'>{t('In progress', '进行中')}</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside className='space-y-4'>
          <section className='rounded-lg border border-slate-200 bg-white p-4'>
            <div className='text-xs font-semibold text-slate-700'>
              {t('Metadata', '元数据')}
            </div>
            <div className='mt-2 text-[11px] text-slate-600'>
              {t('Created by', '创建者')} tgw@learnpalantir.com
            </div>
            <div className='mt-1 text-[11px] text-slate-500'>
              {t('5 minutes ago', '5 分钟前')}
            </div>
            <div className='mt-3 text-[11px] text-slate-600'>
              {t('Last modified by', '最后修改者')} tgw@learnpalantir.com
            </div>
            <div className='mt-1 text-[11px] text-slate-500'>
              {t('2 minutes ago', '2 分钟前')}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
