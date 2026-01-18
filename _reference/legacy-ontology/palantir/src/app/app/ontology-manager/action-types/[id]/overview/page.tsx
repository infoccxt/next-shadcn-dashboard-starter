'use client';

import { useParams } from 'next/navigation';
import {
  BoltIcon,
  CubeIcon,
  DocumentDuplicateIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import { initialActionTypeRows } from '@/features/ontology-manager/lib/mock-data';
import { buildOntologyRid } from '@/lib/ontology-rid';
import { toKebabCase } from '@/lib/ontology-api-name';

export default function ActionTypeOverviewPage() {
  const params = useParams();
  const id =
    typeof params.id === 'string' ? params.id : (params.id?.[0] ?? 'unknown');
  const { t } = useI18n();
  const row = initialActionTypeRows.find((item) => item.id === id);
  const name =
    row?.name ??
    (id === 'gena-modify-issue-priority' ? '[Gena] Modify Issue Priority' : id);
  const objectType = row?.objectType ?? '—';
  const status = row?.status ?? 'Experimental';
  const statusLabel =
    status === 'Active'
      ? t('Active', '启用')
      : status === 'Experimental'
        ? t('Experimental', '实验性')
        : status;
  const createdAt = row?.createdAt ?? '—';
  const rid = buildOntologyRid('action-type', id);
  const apiName = toKebabCase(name);

  return (
    <div className='space-y-4'>
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-[1fr,280px] lg:items-stretch'>
        <div className='rounded-lg border border-gray-200 bg-white p-4'>
          <div className='grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-x-10'>
            <div>
              <span className='text-gray-500'>
                {t('Action Type Name', '动作类型名称')}
              </span>
              <span className='mx-2'>:</span>
              <span className='text-gray-900'>{name}</span>
            </div>

            <div>
              <span className='text-gray-500'>
                {t('Object Type', '对象类型')}
              </span>
              <span className='mx-2'>:</span>
              <span className='text-gray-900'>{objectType}</span>
            </div>

            <div className='min-w-0'>
              <span className='text-gray-500'>{t('Ontology', '本体')}</span>
              <span className='mx-2'>:</span>
              <span className='truncate text-gray-900'>
                Ontologize Public Ontology
              </span>
            </div>

            <div>
              <span className='text-gray-500'>{t('API Name', 'API 名称')}</span>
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
              <span className='text-gray-900'>{createdAt}</span>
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
                {t('Data Update', '数据更新')}
              </span>
              <span className='mx-2'>:</span>
              <span className='text-gray-900'>—</span>
            </div>

            <div>
              <span className='text-gray-500'>{t('Description', '备注')}</span>
              <span className='mx-2'>:</span>
              <button className='text-blue-600 hover:text-blue-700'>
                {t('Add description...', '添加备注...')}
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
              <span className='text-red-700'>{t('Visibility', '可见性')}</span>
              <span className='mx-2 text-red-300'>:</span>
              <span className='text-gray-900'>{t('Normal', '正常')}</span>
            </div>

            <div>
              <span className='text-red-700'>{t('Status', '状态')}</span>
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

      <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
        <p className='text-xs font-semibold text-slate-700'>
          {t('Action Type Overview', '操作类型概览')}
        </p>
        <div className='mt-3 overflow-hidden rounded border border-slate-200 bg-slate-50'>
          <div className='flex items-start gap-6 p-4'>
            <div className='flex items-center gap-2 rounded bg-white px-3 py-2 shadow-sm'>
              <CubeIcon className='h-4 w-4 text-slate-600' />
              <div>
                <p className='text-[11px] font-semibold text-slate-700'>
                  {t('Input', '输入')}
                </p>
                <p className='text-xs text-slate-900'>[Gena] Issue</p>
              </div>
            </div>
            <div className='flex items-center gap-2 rounded bg-white px-3 py-2 shadow-sm'>
              <BoltIcon className='h-4 w-4 text-slate-600' />
              <div>
                <p className='text-[11px] font-semibold text-slate-700'>
                  {t('Rules', '规则')}
                </p>
                <p className='text-xs text-slate-900'>
                  {t('Modify Object', '修改对象')}
                </p>
                <p className='text-[11px] text-slate-500'>
                  {t('Modify Priority', '修改优先级')}
                </p>
              </div>
            </div>
          </div>
          <div className='h-64' />
        </div>
      </div>
    </div>
  );
}
