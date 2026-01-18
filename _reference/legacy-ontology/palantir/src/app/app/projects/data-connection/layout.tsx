'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/components/layout/LanguageProvider';

const tabs = [
  { href: '/app/projects/data-connection', label: 'Sources', exact: true }
];

export default function DataConnectionLayout({
  children
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const { t } = useI18n();
  const isNewSourceWizard = pathname?.startsWith(
    '/app/projects/data-connection/new-source'
  );
  const isSourceDetail = pathname?.startsWith(
    '/app/projects/data-connection/sources/'
  );

  if (isNewSourceWizard || isSourceDetail) {
    return <div className='w-full'>{children}</div>;
  }

  const tabLabels: Record<string, string> = {
    Sources: t('Sources', '数据源'),
    Syncs: t('Syncs', '同步任务'),
    Agents: t('Agents', '代理'),
    'External stacks': t('External stacks', '外部堆栈')
  };

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3'>
        <div className='flex items-center gap-3'>
          <div className='text-sm font-semibold text-slate-900'>
            {t('Data connection', '数据连接')}
          </div>
          <div className='hidden text-xs text-slate-500 md:block'>
            {t(
              'Synchronize and manage data flows between Foundry and external systems.',
              '同步和管理 Foundry 与外部系统之间的数据流。'
            )}
          </div>
        </div>
        <Link
          href='/app/projects/data-connection/new-source'
          className='bg-brand rounded-lg px-3 py-2 text-sm font-medium text-white shadow hover:bg-blue-600'
        >
          {t('+ New source', '+ 新建数据源')}
        </Link>
      </div>

      <div className='rounded-xl border border-slate-200 bg-white'>
        <div className='flex items-center gap-6 border-b border-slate-200 px-4 py-2 text-sm'>
          {tabs.map((tab) => {
            const isActive = tab.exact
              ? pathname === tab.href
              : pathname?.startsWith(tab.href);

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`border-b-2 py-2 ${
                  isActive
                    ? 'border-brand font-semibold text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {tabLabels[tab.label] || tab.label}
              </Link>
            );
          })}
        </div>
        <div className='p-4'>{children}</div>
      </div>
    </div>
  );
}
