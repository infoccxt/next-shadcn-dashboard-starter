'use client';

import { useI18n } from '@/components/layout/LanguageProvider';

export default function OrgOverviewPage() {
  const { t } = useI18n();

  return (
    <div className='space-y-4'>
      <div>
        <h1 className='text-lg font-semibold text-slate-900'>
          {t('Organizations', '组织列表')}
        </h1>
        <p className='text-xs text-slate-500'>
          {t(
            'Manage organizations visible to the current account. This is a static front-end example and can be wired to a real org service later.',
            '用于管理当前账号可见的租户/组织。当前为前端静态示例，后续可对接后端组织服务。'
          )}
        </p>
      </div>
      <div className='overflow-hidden rounded-xl border border-slate-200 bg-white'>
        <table className='min-w-full text-left text-xs text-slate-700'>
          <thead className='bg-slate-50 text-[11px] text-slate-500 uppercase'>
            <tr>
              <th className='px-4 py-2 font-medium'>
                {t('Organization name', '组织名称')}
              </th>
              <th className='px-4 py-2 font-medium'>
                {t('Organization ID', '组织 ID')}
              </th>
              <th className='px-4 py-2 font-medium'>
                {t('Members', '成员数')}
              </th>
              <th className='px-4 py-2 font-medium'>{t('Status', '状态')}</th>
            </tr>
          </thead>
          <tbody>
            <tr className='border-t border-slate-200 bg-white'>
              <td className='px-4 py-2 text-xs text-slate-900'>Demo 组织</td>
              <td className='px-4 py-2 text-[11px] text-slate-500'>
                org_demo_main
              </td>
              <td className='px-4 py-2 text-xs text-slate-700'>12</td>
              <td className='px-4 py-2 text-[11px] text-emerald-500'>活跃</td>
            </tr>
            <tr className='border-t border-slate-200 bg-slate-50'>
              <td className='px-4 py-2 text-xs text-slate-900'>演示子组织 A</td>
              <td className='px-4 py-2 text-[11px] text-slate-500'>
                org_demo_child_a
              </td>
              <td className='px-4 py-2 text-xs text-slate-700'>8</td>
              <td className='px-4 py-2 text-[11px] text-slate-500'>
                只读 · 示例
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
