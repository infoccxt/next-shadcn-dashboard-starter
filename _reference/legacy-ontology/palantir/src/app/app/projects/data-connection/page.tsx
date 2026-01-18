'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useI18n } from '@/components/layout/LanguageProvider';
import {
  ArrowUpTrayIcon,
  BoltIcon,
  CloudArrowDownIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

type SourceRow = {
  id: string;
  name: string;
  path: string;
  href: string;
  creator: string;
  lastEditedBy: string;
  lastViewed: string;
  favorite?: boolean;
};

const mockSources: SourceRow[] = [
  {
    id: 'theme-park-snowflake',
    name: '[Reference][Ontologize Public] Theme Park Syncs - Snowflake',
    path: '/Ontologize Public-33fd9b/[Reference] Theme Park Syncs - Snowflake',
    href: '/app/projects/data-connection/sources/theme-park-snowflake',
    creator: 'Ram Verma',
    lastEditedBy: 'Taylor Gregoire-Wright',
    lastViewed: 'Jul 29, 2024',
    favorite: true
  },
  {
    id: 'aws-s3-source',
    name: '[Reference][Ontologize Public] AWS S3 Source',
    path: '/Ontologize Public-33fd9b/[Reference] Theme Park Syncs - AWS S3',
    href: '/app/projects/data-connection/sources/aws-s3',
    creator: 'Ram Verma',
    lastEditedBy: 'Ram Verma',
    lastViewed: 'Jul 29, 2024',
    favorite: false
  },
  {
    id: 'erp-snowflake',
    name: '[Reference][Ontologize Public] ERP Core Tables - Snowflake',
    path: '/Ontologize Public-33fd9b/[Reference] ERP Core Tables - Snowflake',
    href: '/app/projects/data-connection/sources/erp-snowflake',
    creator: 'Taylor Gregoire-Wright',
    lastEditedBy: 'Taylor Gregoire-Wright',
    lastViewed: 'Aug 2, 2024',
    favorite: true
  },
  {
    id: 'pos-s3',
    name: '[Reference][Ontologize Public] POS Transactions - S3',
    path: '/Ontologize Public-33fd9b/[Reference] POS Transactions - S3',
    href: '/app/projects/data-connection/sources/pos-s3',
    creator: 'Ram Verma',
    lastEditedBy: 'Alex Chen',
    lastViewed: 'Aug 1, 2024',
    favorite: false
  },
  {
    id: 'crm-salesforce',
    name: '[Reference][Ontologize Public] CRM Accounts - Salesforce',
    path: '/Ontologize Public-33fd9b/[Reference] CRM Accounts - Salesforce',
    href: '/app/projects/data-connection/sources/crm-salesforce',
    creator: 'Alex Chen',
    lastEditedBy: 'Alex Chen',
    lastViewed: 'Jul 30, 2024',
    favorite: true
  },
  {
    id: 'iot-s3',
    name: '[Reference][Ontologize Public] IoT Sensor Events - S3',
    path: '/Ontologize Public-33fd9b/[Reference] IoT Sensor Events - S3',
    href: '/app/projects/data-connection/sources/iot-s3',
    creator: 'Taylor Gregoire-Wright',
    lastEditedBy: 'Ram Verma',
    lastViewed: 'Jul 28, 2024',
    favorite: false
  }
];

export default function DataConnectionSourcesPage() {
  const { t } = useI18n();
  const [view, setView] = useState<'recents' | 'favorites'>('recents');
  const [rows, setRows] = useState<SourceRow[]>(mockSources);

  const filtered = useMemo(() => {
    if (view === 'favorites') return rows.filter((r) => r.favorite);
    return rows;
  }, [rows, view]);

  return (
    <div className='page-body'>
      <section className='page-header'>
        <div className='page-header-main'>
          <div>
            <h2 className='page-title'>
              {t('Set up new connections', '设置新连接')}
            </h2>
            <p className='page-subtitle'>
              {t(
                'Connect production systems, upload static extracts, or generate sample data.',
                '连接生产系统、上传静态抽取数据或生成示例数据。'
              )}
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className='sr-only'>{t('Set up new connections', '设置新连接')}</h2>
        <div className='grid gap-4 md:grid-cols-3'>
          <div className='app-card p-4'>
            <div className='flex h-20 items-center justify-center rounded-md bg-slate-50'>
              <CloudArrowDownIcon className='h-10 w-10 text-slate-400' />
            </div>
            <div className='mt-3 flex items-center justify-between'>
              <div className='text-sm font-semibold text-slate-900'>
                {t('Connect to external system', '连接到外部系统')}
              </div>
              <span className='rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700'>
                {t('Recommended', '推荐')}
              </span>
            </div>
            <p className='mt-1 text-xs text-slate-600'>
              {t(
                'Configure a live connection from Foundry to your production system.',
                '配置从 Foundry 到生产系统的实时连接。'
              )}
            </p>
          </div>

          <div className='app-card cursor-not-allowed p-4 opacity-50'>
            <div className='flex h-20 items-center justify-center rounded-md bg-slate-100'>
              <ArrowUpTrayIcon className='h-10 w-10 text-slate-300' />
            </div>
            <div className='mt-3 text-sm font-semibold text-slate-500'>
              {t('Upload static data', '上传静态数据')}
            </div>
            <p className='mt-1 text-xs text-slate-400'>
              {t(
                'Manually upload a one-off extract from your production system.',
                '手动上传生产系统的一次性提取数据。'
              )}
            </p>
          </div>

          <div className='app-card cursor-not-allowed p-4 opacity-50'>
            <div className='flex h-20 items-center justify-center rounded-md bg-slate-100'>
              <BoltIcon className='h-10 w-10 text-slate-300' />
            </div>
            <div className='mt-3 text-sm font-semibold text-slate-500'>
              {t('Input or generate data', '输入或生成数据')}
            </div>
            <p className='mt-1 text-xs text-slate-400'>
              {t(
                'Synthesize a small quantity of data so you can start pipelining and building workflows.',
                '合成少量数据，以便开始构建管道和工作流。'
              )}
            </p>
          </div>
        </div>
      </section>

      <section className='app-card p-0'>
        <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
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
          <Link
            href='/app/projects/data-connection'
            className='text-brand text-xs font-medium hover:underline'
          >
            {t('View all →', '查看全部 →')}
          </Link>
        </div>

        <div className='overflow-x-auto'>
          <table className='w-full text-left text-xs'>
            <thead className='bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
              <tr>
                <th className='px-4 py-2'>{t('Files', '文件')}</th>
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
                    colSpan={5}
                  >
                    {t('No sources found', '未找到数据源')}
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id} className='hover:bg-slate-50'>
                    <td className='px-4 py-3'>
                      <Link
                        className='font-medium text-slate-900 hover:underline'
                        href={row.href}
                      >
                        {row.name}
                      </Link>
                      <div className='mt-0.5 text-[11px] text-slate-500'>
                        {row.path}
                      </div>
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
              'Follow the lesson flow: click "New source" in the top-right, then choose Source type (S3) → Name and location → Connection details (URL/Region/Credentials) → Output folder → Summary → Explore source → Create sync.',
              '按课程流程：点击右上角 New source → 选择 Source type（S3）→ Name and location → Connection details（URL/Region/Credentials）→ Output folder → Summary → Explore source → Create sync。'
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
