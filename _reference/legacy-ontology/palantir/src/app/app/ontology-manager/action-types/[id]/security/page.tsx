'use client';

import { ShieldCheckIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { useEffect, useState, type ReactNode } from 'react';
import { useParams } from 'next/navigation';
import {
  deriveFormFieldsFromRules,
  readActionTypeRules,
  type ActionTypeFormField
} from '@/features/ontology-manager/lib/action-type-rules';
import { SubmissionCriteriaBuilder } from '@/features/ontology-manager/ui/components/SubmissionCriteriaBuilder';
import { PermissionBreakdown } from '@/features/ontology-manager/ui/components/PermissionBreakdown';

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

function Card({
  title,
  children,
  right
}: {
  title: string;
  children: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
      <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
        <div className='flex items-center gap-2'>
          <ShieldCheckIcon className='h-4 w-4 text-slate-500' />
          <p className='text-sm font-semibold text-slate-900'>{title}</p>
        </div>
        {right}
      </div>
      <div className='p-4'>{children}</div>
    </div>
  );
}

export default function ActionTypeSecurityPage() {
  const params = useParams();
  const actionId =
    typeof params.id === 'string' ? params.id : (params.id?.[0] ?? 'unknown');

  const [executorTab, setExecutorTab] = useState<'User' | 'Group'>('User');
  const [executorPickerOpen, setExecutorPickerOpen] = useState(false);
  const [executorSelection, setExecutorSelection] =
    useState<'Everyone in Ontologize Public'>('Everyone in Ontologize Public');

  const [parameters, setParameters] = useState<ActionTypeFormField[]>([]);

  useEffect(() => {
    const rules = readActionTypeRules(actionId);
    setParameters(deriveFormFieldsFromRules(rules));
  }, [actionId]);

  return (
    <div className='space-y-4'>
      <Card title='执行者'>
        <div className='space-y-3'>
          <div className='border-b border-slate-200'>
            {[
              { value: 'User' as const, label: '用户' },
              { value: 'Group' as const, label: '分组' }
            ].map(({ value, label }) => (
              <button
                key={value}
                type='button'
                onClick={() => {
                  setExecutorTab(value);
                  setExecutorPickerOpen(false);
                }}
                className={`mr-6 border-b-2 pb-2 text-sm ${
                  executorTab === value
                    ? 'border-brand font-medium text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className='relative'>
            <button
              type='button'
              onClick={() => setExecutorPickerOpen((prev) => !prev)}
              className='flex w-full items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-left text-sm'
              aria-haspopup='listbox'
              aria-expanded={executorPickerOpen}
            >
              <span className='text-slate-700'>
                {executorSelection === 'Everyone in Ontologize Public'
                  ? '允许所有人使用此动作类型'
                  : executorSelection}
              </span>
              <ChevronDownIcon className='h-4 w-4 text-slate-400' />
            </button>

            {executorPickerOpen && (
              <div className='absolute top-full right-0 left-0 z-10 mt-1 overflow-hidden rounded border border-slate-200 bg-white shadow'>
                <button
                  type='button'
                  role='option'
                  aria-selected={
                    executorSelection === 'Everyone in Ontologize Public'
                  }
                  onClick={() => {
                    setExecutorSelection('Everyone in Ontologize Public');
                    setExecutorPickerOpen(false);
                  }}
                  className='flex w-full items-center justify-between px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50'
                >
                  <span>允许所有人使用此动作类型</span>
                  {executorSelection === 'Everyone in Ontologize Public' && (
                    <span className='text-xs text-slate-400'>已选</span>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </Card>

      <SubmissionCriteriaBuilder actionId={actionId} parameters={parameters} />

      <PermissionBreakdown />

      <Card title='前端使用者'>
        <div className='flex items-center justify-between rounded border border-slate-200 bg-white px-3 py-2'>
          <p className='text-xs text-slate-700'>
            允许 Foundry Automate 提交此操作
          </p>
          <Toggle on={true} />
        </div>
      </Card>

      <Card title='通知失败设置'>
        <p className='text-xs text-slate-600'>
          选择当收到通知的用户无权查看此操作编辑的对象时如何处理通知
        </p>
        <div className='mt-3 grid gap-3 md:grid-cols-2'>
          <label className='flex cursor-pointer gap-3 rounded border border-blue-200 bg-blue-50 px-3 py-3'>
            <input type='radio' checked readOnly className='mt-1 h-4 w-4' />
            <div>
              <p className='text-xs font-semibold text-slate-900'>
                要求所有用户都具有权限{' '}
                <span className='ml-2 rounded bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600'>
                  默认
                </span>
              </p>
              <p className='mt-1 text-xs text-slate-600'>
                如果任何用户无法看到对象，操作将失败，并且不会向任何用户发送通知
              </p>
            </div>
          </label>
          <label className='flex cursor-pointer gap-3 rounded border border-slate-200 bg-white px-3 py-3'>
            <input type='radio' readOnly className='mt-1 h-4 w-4' />
            <div>
              <p className='text-xs font-semibold text-slate-900'>
                要求任何用户具有权限
              </p>
              <p className='mt-1 text-xs text-slate-600'>
                如果至少有一个用户可以看到对象，操作将成功。具有权限的用户将收到通知
              </p>
            </div>
          </label>
        </div>
      </Card>
    </div>
  );
}
