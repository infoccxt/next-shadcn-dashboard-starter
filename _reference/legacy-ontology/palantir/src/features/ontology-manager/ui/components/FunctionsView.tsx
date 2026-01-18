'use client';

import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { CodeBracketIcon } from '@heroicons/react/24/outline';
import { functionRows } from '@/features/ontology-manager/lib/mock-data';
import { useI18n } from '@/components/layout/LanguageProvider';

export function FunctionsView({ search }: { search: string }) {
  const router = useRouter();
  const { t } = useI18n();
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return functionRows;
    return functionRows.filter((row) => row.name.toLowerCase().includes(q));
  }, [search]);

  return (
    <div className='app-card overflow-hidden'>
      <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/60 px-4 py-3'>
        <div className='flex min-w-0 flex-1 items-center gap-3'>
          <div className='flex flex-shrink-0 items-center gap-2'>
            <h2 className='text-sm font-semibold text-slate-900'>
              {t('Functions', '函数')}
            </h2>
            <span className='app-chip'>{filtered.length}</span>
          </div>
          <div className='truncate text-xs text-slate-500'>
            {t(
              'Functions on Objects (TypeScript) are used to perform complex calculations and writebacks on Ontology Objects. When creating, you enter a Jupyter-like notebook/IDE page for writing, running, and publishing.',
              '函数是接受输入参数并返回输出结果的自定义代码逻辑'
            )}
          </div>
        </div>
        <button
          onClick={() => router.push('/app/ontology-manager/functions/new')}
          className='bg-brand flex-shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'
        >
          {t('New function', '新建函数')}
        </button>
      </div>
      <div className='overflow-x-auto'>
        <table className='min-w-full text-left text-xs text-slate-700'>
          <thead className='border-b border-slate-200 bg-white text-[11px] text-slate-500 uppercase'>
            <tr>
              <th className='px-4 py-3 font-semibold'>{t('Name', '名称')}</th>
              <th className='px-4 py-3 font-semibold'>
                {t('Repository', '仓库')}
              </th>
              <th className='px-4 py-3 font-semibold'>
                {t('Version', '版本')}
              </th>
              <th className='px-4 py-3 font-semibold'>{t('Status', '状态')}</th>
              <th className='px-4 py-3 font-semibold'>
                {t('Updated', '更新时间')}
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-slate-100'>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className='px-4 py-8 text-center text-xs text-slate-500'
                >
                  No functions match &quot;{search.trim() || '—'}&quot;
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr
                  key={row.id}
                  onClick={() =>
                    router.push(`/app/ontology-manager/functions/${row.id}`)
                  }
                  className='cursor-pointer hover:bg-slate-50'
                >
                  <td className='px-4 py-3'>
                    <div className='flex items-center gap-2'>
                      <div className='flex h-6 w-6 items-center justify-center rounded bg-slate-100'>
                        <CodeBracketIcon className='h-4 w-4 text-slate-600' />
                      </div>
                      <span className='text-xs font-medium text-slate-900'>
                        {row.name}
                      </span>
                    </div>
                  </td>
                  <td className='px-4 py-3 text-xs text-slate-700'>
                    {row.repository}
                  </td>
                  <td className='px-4 py-3 text-xs text-slate-700'>
                    {row.version}
                  </td>
                  <td className='px-4 py-3'>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        row.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 ring-inset'
                          : 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20 ring-inset'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className='px-4 py-3 text-xs text-slate-500'>
                    {row.updatedAt}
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
