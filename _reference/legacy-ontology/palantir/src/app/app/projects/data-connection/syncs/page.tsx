'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useI18n } from '@/components/layout/LanguageProvider';

type SyncStatus = 'Succeeded' | 'Failed' | 'Running' | 'Queued';

type SyncRow = {
  id: string;
  task: string;
  dataset: string;
  status: SyncStatus;
  lastRun: string;
  nextRun: string;
  records: string;
  duration: string;
  sourceId: string;
  sourceName: string;
  enabled: boolean;
};

const mockSyncs: SyncRow[] = [
  {
    id: 'theme-park-downtime-daily',
    task: 'Daily downtime import',
    dataset: 'plant_downtime_new.csv',
    status: 'Succeeded',
    lastRun: 'Today 03:53 PM',
    nextRun: 'Tonight 12:00 AM',
    records: '3.4k',
    duration: '41s',
    sourceId: 'theme-park-snowflake',
    sourceName: '[Taylor] Data Connection Lesson AWS S3',
    enabled: true
  },
  {
    id: 'erp-orders-daily',
    task: 'ERP orders sync',
    dataset: 'orders',
    status: 'Failed',
    lastRun: '4 hours ago',
    nextRun: 'Tonight 2:00 AM',
    records: '12.5k',
    duration: '3m 12s',
    sourceId: 'erp-snowflake',
    sourceName: 'ERP Core Tables - Snowflake',
    enabled: true
  },
  {
    id: 's3-pos-events-hourly',
    task: 'POS events hourly',
    dataset: 'pos_events',
    status: 'Running',
    lastRun: '—',
    nextRun: 'In progress',
    records: '—',
    duration: '—',
    sourceId: 'pos-s3',
    sourceName: 'POS Transactions - S3',
    enabled: true
  },
  {
    id: 'crm-accounts-manual',
    task: 'CRM accounts sync',
    dataset: 'accounts',
    status: 'Failed',
    lastRun: 'Yesterday 8:13pm',
    nextRun: 'Manual',
    records: '8.2k',
    duration: '59s',
    sourceId: 'crm-salesforce',
    sourceName: 'CRM Accounts - Salesforce',
    enabled: false
  },
  {
    id: 'iot-sensors-nightly',
    task: 'IoT sensors nightly',
    dataset: 'sensor_events',
    status: 'Succeeded',
    lastRun: 'Today 1:02am',
    nextRun: 'Tomorrow 1:00 AM',
    records: '45.8k',
    duration: '1m 27s',
    sourceId: 'iot-s3',
    sourceName: 'IoT Sensor Events - S3',
    enabled: true
  },
  {
    id: 'ad-hoc-validation',
    task: 'Ad hoc validation',
    dataset: 'plant_downtime_new.csv',
    status: 'Queued',
    lastRun: '—',
    nextRun: 'Queued',
    records: '—',
    duration: '—',
    sourceId: 'theme-park-snowflake',
    sourceName: '[Taylor] Data Connection Lesson AWS S3',
    enabled: true
  }
];

export default function DataConnectionSyncsPage() {
  const { t } = useI18n();
  const [rows, setRows] = useState<SyncRow[]>(mockSyncs);
  const [showFailedOnly, setShowFailedOnly] = useState(false);

  const filtered = useMemo(
    () => (showFailedOnly ? rows.filter((r) => r.status === 'Failed') : rows),
    [rows, showFailedOnly]
  );

  const handleToggleEnabled = (row: SyncRow) => {
    setRows((prev) =>
      prev.map((r) => (r.id === row.id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const renderStatusPill = (status: SyncStatus) => {
    if (status === 'Succeeded') {
      return (
        <span className='rounded bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700'>
          {t('Succeeded', '成功')}
        </span>
      );
    }
    if (status === 'Failed') {
      return (
        <span className='rounded bg-rose-50 px-2 py-1 text-[11px] font-semibold text-rose-700'>
          {t('Failed', '失败')}
        </span>
      );
    }
    if (status === 'Running') {
      return (
        <span className='rounded bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700'>
          {t('Running', '运行中')}
        </span>
      );
    }
    return (
      <span className='rounded bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-700'>
        {t('Queued', '排队中')}
      </span>
    );
  };

  return (
    <div className='flex h-full flex-col gap-4 p-4'>
      <div className='flex items-center justify-between'>
        <div>
          <div className='text-sm font-semibold text-slate-900'>
            {t('Load tasks', '加载任务')}
          </div>
          <div className='text-xs text-slate-600'>
            {t(
              'Monitor and manage all sync runs across your sources.',
              '在此集中查看和管理所有 Source 下的同步任务。'
            )}
          </div>
        </div>
        <button
          type='button'
          onClick={() => setShowFailedOnly((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
            showFailedOnly
              ? 'border-rose-300 bg-rose-50 text-rose-700'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <span
            className={`flex h-4 w-7 items-center rounded-full p-0.5 ${
              showFailedOnly ? 'bg-rose-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`h-3 w-3 rounded-full bg-white shadow transition-transform ${
                showFailedOnly ? 'translate-x-3' : ''
              }`}
            />
          </span>
          <span>{t('Show failed only', '仅显示失败任务')}</span>
        </button>
      </div>

      <div className='overflow-hidden rounded-lg border border-slate-200 bg-white'>
        <table className='min-w-full text-left text-xs'>
          <thead className='bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
            <tr>
              <th className='px-3 py-2'>{t('Task', '任务')}</th>
              <th className='px-3 py-2'>{t('Source', '数据源')}</th>
              <th className='px-3 py-2'>{t('Dataset', '数据集')}</th>
              <th className='px-3 py-2'>{t('Status', '状态')}</th>
              <th className='px-3 py-2'>{t('Last run', '最后运行')}</th>
              <th className='px-3 py-2'>{t('Next run', '下次运行')}</th>
              <th className='px-3 py-2'>{t('Records', '记录数')}</th>
              <th className='px-3 py-2'>{t('Duration', '持续时间')}</th>
              <th className='px-3 py-2 text-right'>{t('Actions', '操作')}</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-slate-200'>
            {filtered.length === 0 ? (
              <tr>
                <td
                  className='px-4 py-8 text-center text-xs text-slate-600'
                  colSpan={9}
                >
                  {showFailedOnly
                    ? t(
                        'No failed syncs in the selected time window.',
                        '当前时间范围内没有失败的同步任务。'
                      )
                    : t('No syncs found.', '暂无同步任务。')}
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.id} className='hover:bg-slate-50'>
                  <td className='px-3 py-2 font-semibold text-slate-900'>
                    {row.task}
                  </td>
                  <td className='px-3 py-2 text-slate-700'>
                    <Link
                      href={`/app/projects/data-connection/sources/${row.sourceId}/edit-syncs`}
                      className='text-brand font-medium hover:underline'
                    >
                      {row.sourceName}
                    </Link>
                  </td>
                  <td className='px-3 py-2 text-slate-700'>{row.dataset}</td>
                  <td className='px-3 py-2'>{renderStatusPill(row.status)}</td>
                  <td className='px-3 py-2 text-slate-700'>{row.lastRun}</td>
                  <td className='px-3 py-2 text-slate-700'>{row.nextRun}</td>
                  <td className='px-3 py-2 text-slate-700'>{row.records}</td>
                  <td className='px-3 py-2 text-slate-700'>{row.duration}</td>
                  <td className='px-3 py-2'>
                    <div className='flex items-center justify-end gap-2'>
                      <button
                        type='button'
                        onClick={() => handleToggleEnabled(row)}
                        className={`rounded border px-2 py-1 text-[11px] font-medium ${
                          row.enabled
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'border-slate-300 bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                        title={
                          row.enabled
                            ? t('Disable', '停用')
                            : t('Enable', '启用')
                        }
                      >
                        {row.enabled ? t('On', '启用') : t('Off', '停用')}
                      </button>
                      <Link
                        href={`/app/projects/data-connection/sources/${row.sourceId}/edit-syncs`}
                        className='rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50'
                      >
                        {t('Edit', '编辑')}
                      </Link>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
