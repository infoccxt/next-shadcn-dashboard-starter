'use client';

import { useI18n } from '@/components/layout/LanguageProvider';

export default function OrgMembersPage() {
  const { t } = useI18n();

  return (
    <div className='space-y-4'>
      <div>
        <h1 className='text-lg font-semibold text-slate-900'>
          {t('Members & roles', '成员与角色')}
        </h1>
        <p className='text-xs text-slate-500'>
          {t(
            'Example member list and role view for organization management. This is a static demo; later it can be wired to real permissions and invite flows.',
            '演示“组织管理”场景下的成员列表与角色视图，当前为静态示例，后续可挂接真实权限与邀请流程。'
          )}
        </p>
      </div>
      <div className='overflow-hidden rounded-xl border border-slate-200 bg-white'>
        <table className='min-w-full text-left text-xs text-slate-700'>
          <thead className='bg-slate-50 text-[11px] text-slate-500 uppercase'>
            <tr>
              <th className='px-4 py-2 font-medium'>{t('Member', '成员')}</th>
              <th className='px-4 py-2 font-medium'>{t('Email', '邮箱')}</th>
              <th className='px-4 py-2 font-medium'>{t('Role', '角色')}</th>
              <th className='px-4 py-2 font-medium'>{t('Status', '状态')}</th>
            </tr>
          </thead>
          <tbody>
            <tr className='border-t border-slate-200 bg-white'>
              <td className='px-4 py-2 text-xs text-slate-900'>王浩（示例）</td>
              <td className='px-4 py-2 text-[11px] text-slate-500'>
                hao.wang@example.com
              </td>
              <td className='px-4 py-2 text-xs text-slate-700'>系统管理员</td>
              <td className='px-4 py-2 text-[11px] text-emerald-500'>已激活</td>
            </tr>
            <tr className='border-t border-slate-200 bg-slate-50'>
              <td className='px-4 py-2 text-xs text-slate-900'>
                Li Mei（示例）
              </td>
              <td className='px-4 py-2 text-[11px] text-slate-500'>
                mei.li@example.com
              </td>
              <td className='px-4 py-2 text-xs text-slate-700'>成员</td>
              <td className='px-4 py-2 text-[11px] text-slate-500'>
                待激活 · 邀请已发送
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
