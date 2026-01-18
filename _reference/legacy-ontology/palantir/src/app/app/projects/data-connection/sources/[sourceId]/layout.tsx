'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { LineageGraph } from '@/components/data-connection/LineageGraph';
import { useI18n } from '@/components/layout/LanguageProvider';

const tabs = [
  {
    id: 'overview',
    label: { en: 'Overview', zh: '概览' },
    suffix: '',
    exact: true
  },
  {
    id: 'connection-settings',
    label: { en: 'Connection settings', zh: '连接设置' },
    suffix: '/connection-settings'
  },
  {
    id: 'virtual-tables',
    label: { en: 'Virtual tables', zh: '虚拟表' },
    suffix: '/virtual-tables'
  },
  {
    id: 'edit-syncs',
    label: { en: 'Edit syncs', zh: '编辑同步' },
    suffix: '/edit-syncs',
    disabled: true
  },
  {
    id: 'explore',
    label: { en: 'Explore source', zh: '浏览数据源' },
    suffix: '/explore',
    disabled: true
  },
  {
    id: 'logs',
    label: { en: 'Logs', zh: '日志' },
    suffix: '/logs',
    disabled: true
  }
];

export default function DataConnectionSourceLayout({
  children
}: {
  children: ReactNode;
}) {
  const { t } = useI18n();
  const pathname = usePathname();
  const params = useParams<{ sourceId?: string | string[] }>();
  // Directly access the property - Next.js 15 allows direct property access
  // but warns against enumerating (Object.keys, for...in, etc.)
  const rawId = params?.sourceId;
  const sourceId =
    typeof rawId === 'string'
      ? rawId
      : Array.isArray(rawId)
        ? rawId[0]
        : 'source';
  const sourceName =
    sourceId === 'aws-s3'
      ? '[Taylor] Data Connection Lesson AWS S3'
      : sourceId === 'postgres'
        ? 'Data Connection Training - Postgres'
        : sourceId;
  const sourceTypeLabel =
    sourceId === 'aws-s3'
      ? 'S3'
      : sourceId === 'postgres'
        ? 'Postgres'
        : 'Source';
  const [showLineage, setShowLineage] = useState(false);

  const leftTabs = tabs.filter((tab) => !tab.disabled);
  const rightTabs = tabs.filter((tab) => tab.disabled);

  return (
    <div className='flex min-h-[calc(100vh-160px)] flex-col space-y-3'>
      <div className='rounded-xl border border-slate-200 bg-white'>
        <div className='flex items-center justify-between px-4 py-3'>
          <div className='flex items-center gap-3'>
            <Link
              href='/app/projects/data-connection'
              className='text-sm font-semibold text-slate-900 hover:underline'
            >
              {t('Data connection', '数据连接')}
            </Link>
            <span className='text-slate-300'>›</span>
            <div className='text-sm font-semibold text-slate-900'>
              {sourceName}
            </div>
            <span className='text-xs text-slate-500'>({sourceTypeLabel})</span>
          </div>
          <div className='flex items-center gap-2'>
            <Link
              href={`/app/projects/data-connection/sources/${sourceId}/explore`}
              className='bg-brand rounded px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-600'
            >
              {t('Explore and create syncs', '浏览并创建同步')}
            </Link>
            <button
              onClick={() => setShowLineage(true)}
              className='rounded border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'
            >
              {t('Explore lineage', '浏览血缘')}
            </button>
            <button className='rounded border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
              {t('Share', '分享')}
            </button>
          </div>
        </div>

        <div className='flex items-center gap-6 border-t border-slate-200 px-4 text-sm'>
          {leftTabs.map((tab) => {
            const href = `/app/projects/data-connection/sources/${sourceId}${tab.suffix}`;
            const active = tab.exact
              ? pathname === href
              : pathname?.startsWith(href);

            return (
              <Link
                key={tab.id}
                href={href}
                className={`border-b-2 py-2 ${
                  active
                    ? 'border-brand font-semibold text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {t(tab.label.en, tab.label.zh)}
              </Link>
            );
          })}
          <div className='ml-auto flex items-center gap-6'>
            {rightTabs.map((tab) => (
              <span
                key={tab.id}
                className='cursor-not-allowed border-b-2 border-transparent py-2 text-slate-400'
                aria-disabled='true'
              >
                {t(tab.label.en, tab.label.zh)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className='flex-1 rounded-xl border border-slate-200 bg-white p-4'>
        {children}
      </div>

      {/* Lineage Modal */}
      {showLineage && (
        <div className='fixed inset-0 z-50 flex flex-col bg-white'>
          <div className='flex h-full w-full flex-col'>
            <LineageGraph
              sourceId={sourceId}
              onClose={() => setShowLineage(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
