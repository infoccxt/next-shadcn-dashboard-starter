'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  PlusIcon,
  DocumentTextIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';
import {
  deriveFormFieldsFromRules,
  readActionTypeRules,
  type ActionTypeFormField
} from '@/features/ontology-manager/lib/action-type-rules';

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`relative inline-flex h-5 w-9 items-center rounded-full ${
        on ? 'bg-brand' : 'bg-slate-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
          on ? 'translate-x-4' : 'translate-x-1'
        }`}
      />
    </span>
  );
}

export default function ActionTypeFormPage() {
  const params = useParams();
  const actionId =
    typeof params.id === 'string' ? params.id : (params.id?.[0] ?? 'unknown');

  const [fields, setFields] = useState<ActionTypeFormField[]>([]);

  useEffect(() => {
    const rules = readActionTypeRules(actionId);
    setFields(deriveFormFieldsFromRules(rules));
  }, [actionId]);

  const getFieldIcon = (field: ActionTypeFormField) => {
    if (field.propertyType === 'Date') return 'document';
    return 'string';
  };

  const getInputType = (field: ActionTypeFormField) => {
    switch (field.propertyType) {
      case 'Number':
        return 'number';
      case 'Date':
        return 'datetime-local';
      default:
        return 'text';
    }
  };

  return (
    <div className='grid gap-4 lg:grid-cols-[minmax(0,_1fr)_360px]'>
      <div className='space-y-4'>
        <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
          <div className='border-b border-slate-200 px-4 py-3'>
            <p className='text-sm font-semibold text-slate-900'>表单内容</p>
          </div>
          <div className='p-4'>
            <div className='space-y-2'>
              {fields.map((field) => (
                <div key={field.id} className='relative'>
                  <Link
                    href={`/app/ontology-manager/action-types/${actionId}/form/${field.id}`}
                    className='flex cursor-pointer items-center justify-between rounded border border-slate-200 bg-white px-3 py-2 transition-all hover:border-blue-300 hover:bg-blue-50'
                  >
                    <div className='flex items-center gap-2'>
                      <div className='flex h-6 w-6 items-center justify-center rounded bg-slate-100'>
                        {getFieldIcon(field) === 'document' ? (
                          <DocumentTextIcon className='h-4 w-4 text-slate-600' />
                        ) : (
                          <span className='text-[10px] font-semibold text-slate-600'>
                            &quot;
                          </span>
                        )}
                      </div>
                      <div>
                        <p className='text-sm font-medium text-slate-900'>
                          {field.label}
                        </p>
                        <p className='text-[11px] text-slate-500'>
                          {field.objectTypeName} · 规则中使用
                        </p>
                      </div>
                    </div>
                    <span className='rounded bg-blue-50 px-2 py-0.5 text-[11px] text-blue-700'>
                      规则参数
                    </span>
                  </Link>
                </div>
              ))}
              {fields.length === 0 && (
                <div className='rounded border border-dashed border-slate-200 px-3 py-6 text-center text-sm text-slate-500'>
                  在规则中添加 Map to 参数后会出现在这里
                </div>
              )}
            </div>

            <div className='mt-4 flex items-center gap-2'>
              <button className='bg-brand rounded px-3 py-2 text-xs font-medium text-white hover:bg-blue-600'>
                <span className='inline-flex items-center gap-1'>
                  <PlusIcon className='h-4 w-4' />
                  添加新参数
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
          <div className='border-b border-slate-200 px-4 py-3'>
            <p className='text-sm font-semibold text-slate-900'>提交选项</p>
          </div>
          <div className='divide-y divide-slate-200'>
            <div className='flex cursor-not-allowed items-center justify-between px-4 py-3 opacity-50'>
              <div>
                <p className='text-sm font-medium text-slate-900'>
                  允许在操作提交后撤销
                  <span className='ml-2 text-xs text-red-600'>
                    （第一期不实现）
                  </span>
                </p>
                <p className='mt-1 text-xs text-slate-500'>
                  直接在点击操作上的提交按钮后，显示撤销选项。
                </p>
              </div>
              <Toggle on={true} />
            </div>
          </div>
        </div>
      </div>

      <div className='space-y-3'>
        <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
          <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
            <p className='text-sm font-semibold text-slate-900'>表单预览</p>
            <button className='flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 hover:bg-slate-50'>
              表单
              <ChevronDownIcon className='h-4 w-4' />
            </button>
          </div>
          <div className='p-4'>
            <div className='rounded border border-slate-200 bg-white p-3 shadow-sm'>
              <p className='text-sm font-semibold text-slate-900'>
                [Gena] Modify Issue Priority
              </p>
              {fields.length > 0 ? (
                <>
                  <div className='mt-3 space-y-3'>
                    {fields.map((field) => (
                      <div key={field.id}>
                        <label className='text-xs font-semibold text-slate-700'>
                          {field.label} <span className='text-red-600'>*</span>
                        </label>
                        {field.propertyType === 'Date' ? (
                          <input
                            type={getInputType(field)}
                            className='mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm text-slate-500'
                          />
                        ) : field.propertyType === 'Boolean' ? (
                          <div className='mt-1 flex items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-500'>
                            选择...
                            <ChevronDownIcon className='h-4 w-4' />
                          </div>
                        ) : (
                          <input
                            type={getInputType(field)}
                            className='mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm'
                            placeholder=''
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className='mt-4 flex items-center justify-end gap-2'>
                    <button className='rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                      取消
                    </button>
                    <button className='rounded bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700'>
                      提交
                    </button>
                  </div>
                </>
              ) : (
                <div className='mt-4 py-8 text-center'>
                  <p className='text-sm text-slate-500'>暂无表单字段</p>
                  <p className='mt-1 text-xs text-slate-400'>
                    请先在规则中配置 Map to 参数
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
