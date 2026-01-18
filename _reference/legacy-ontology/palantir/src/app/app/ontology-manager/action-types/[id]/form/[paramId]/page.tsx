'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ChevronLeftIcon,
  DocumentTextIcon,
  TrashIcon,
  Square3Stack3DIcon,
  PlusCircleIcon,
  XMarkIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import {
  deriveFormFieldsFromRules,
  readActionTypeRules,
  type ActionTypeFormField
} from '@/features/ontology-manager/lib/action-type-rules';

function Toggle({ on, onChange }: { on: boolean; onChange?: () => void }) {
  return (
    <button
      type='button'
      aria-pressed={on}
      onClick={onChange}
      className={`focus-visible:ring-brand/40 relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none ${
        on ? 'bg-brand' : 'bg-slate-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
          on ? 'translate-x-4' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

export default function ParamDetailPage() {
  const params = useParams();
  const actionId =
    typeof params.id === 'string' ? params.id : (params.id?.[0] ?? 'unknown');
  const paramId = params.paramId as string;
  const [paramsList, setParamsList] = useState<ActionTypeFormField[]>([]);

  const [activeTab, setActiveTab] = useState<
    'value' | 'display' | 'overrides' | 'details'
  >('value');
  const [constraints, setConstraints] = useState({
    required: true,
    unique: false,
    notNull: false
  });
  const [allowMultiple, setAllowMultiple] = useState(false);
  const [activeOverride, setActiveOverride] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const rules = readActionTypeRules(actionId);
    setParamsList(deriveFormFieldsFromRules(rules));
  }, [actionId]);

  const paramDetail = paramsList.find((p) => p.id === paramId);
  const paramLabel = paramDetail?.label ?? '参数';
  const paramType = paramDetail?.propertyType ?? 'String';
  const paramSource = paramDetail?.objectTypeName ?? '未指定对象类型';

  return (
    <div className='grid gap-4 lg:grid-cols-[240px_minmax(0,_1fr)]'>
      {/* Left Sidebar */}
      <aside className='rounded-lg border border-slate-200 bg-white shadow-sm'>
        <div className='border-b border-slate-200 px-3 py-3'>
          <Link
            href={`/app/ontology-manager/action-types/${actionId}/form`}
            className='flex items-center gap-2 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900'
          >
            <ChevronLeftIcon className='h-4 w-4' />
            返回表单
          </Link>
        </div>

        <div className='px-3 py-3'>
          <p className='text-[11px] font-semibold tracking-wider text-slate-500 uppercase'>
            表单内的参数
          </p>
          <div className='mt-2 space-y-1'>
            {paramsList.map((param) => {
              const isActive = param.id === paramId;
              return (
                <Link
                  key={param.id}
                  href={`/app/ontology-manager/action-types/${actionId}/form/${param.id}`}
                  className={`flex items-center gap-2 rounded-md px-2 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-brand/10 text-brand'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <DocumentTextIcon className='h-4 w-4 flex-shrink-0' />
                  <span className='truncate'>{param.label}</span>
                </Link>
              );
            })}
            {paramsList.length === 0 && (
              <div className='rounded border border-dashed border-slate-200 px-2 py-3 text-center text-xs text-slate-400'>
                暂无参数
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className='min-w-0 space-y-4'>
        {/* Header + Tabs */}
        <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
          <div className='flex flex-wrap items-start justify-between gap-3 px-4 py-4'>
            <div>
              <h2 className='text-lg font-semibold text-slate-900'>
                {paramLabel}
              </h2>
              <p className='mt-1 text-xs text-slate-500'>{paramSource}</p>
            </div>
            <div className='flex flex-wrap items-center gap-2'>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className='inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'
              >
                <EyeIcon className='h-4 w-4' />
                {showPreview ? '隐藏预览' : '预览表单'}
              </button>
              <button className='inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                <Square3Stack3DIcon className='h-4 w-4' />
                复制
              </button>
              <button className='inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50'>
                <TrashIcon className='h-4 w-4' />
                删除
              </button>
              <button className='inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                <span className='font-semibold text-slate-700'>
                  {paramType}
                </span>
                <svg
                  className='h-4 w-4 text-slate-500'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M19 9l-7 7-7-7'
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className='border-t border-slate-200 px-4'>
            <nav className='flex gap-6'>
              {[
                { id: 'value' as const, label: '值' },
                { id: 'display' as const, label: '展示' },
                { id: 'overrides' as const, label: '覆盖' },
                { id: 'details' as const, label: '详情' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`border-b-2 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'border-brand text-slate-900'
                      : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'value' && (
          <div className='space-y-6'>
            {/* 通用 Section */}
            <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
              <div className='border-b border-slate-200 px-4 py-3'>
                <h3 className='text-sm font-semibold text-slate-900'>
                  通用配置
                </h3>
                <p className='mt-1 text-xs text-slate-500'>
                  设置字段的基本属性
                </p>
              </div>
              <div className='p-4'>
                <div className='grid gap-3 md:grid-cols-3'>
                  {/* 必填 */}
                  <div className='hover:border-brand/40 hover:bg-brand/5 relative flex flex-col items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-3 py-3 transition-all'>
                    <div className='flex items-center gap-2'>
                      <Toggle
                        on={constraints.required}
                        onChange={() =>
                          setConstraints((prev) => ({
                            ...prev,
                            required: !prev.required
                          }))
                        }
                      />
                      <button
                        onClick={() =>
                          setActiveOverride(
                            activeOverride === 'required' ? null : 'required'
                          )
                        }
                        className='hover:text-brand text-slate-400 transition-colors'
                        title='添加覆盖器'
                      >
                        <PlusCircleIcon className='h-5 w-5' />
                      </button>
                    </div>
                    <p className='mt-3 text-sm font-medium text-slate-900'>
                      必填
                    </p>

                    {/* 覆盖器展开面板 */}
                    {activeOverride === 'required' && (
                      <div className='absolute top-full right-0 left-0 z-10 mt-2 rounded-md border border-slate-200 bg-white p-3 shadow-lg'>
                        <div className='mb-3 flex items-center justify-between'>
                          <p className='text-xs font-semibold text-slate-700'>
                            覆盖器配置
                          </p>
                          <button
                            onClick={() => setActiveOverride(null)}
                            className='text-slate-400 hover:text-slate-600'
                          >
                            <XMarkIcon className='h-4 w-4' />
                          </button>
                        </div>
                        <div className='space-y-3'>
                          <div>
                            <label className='mb-1 block text-xs text-slate-600'>
                              IF 条件
                            </label>
                            <select className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 px-2 py-1.5 text-xs text-slate-700 outline-none focus:ring-2'>
                              <option>选择条件...</option>
                              <option>User input</option>
                              <option>User</option>
                              <option>Group</option>
                              <option>Multiple choice</option>
                            </select>
                          </div>
                          <div>
                            <label className='mb-1 block text-xs text-slate-600'>
                              THEN 操作
                            </label>
                            <select className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 px-2 py-1.5 text-xs text-slate-700 outline-none focus:ring-2'>
                              <option>设置为必填</option>
                              <option>设置为可选</option>
                            </select>
                          </div>
                          <div className='mt-3 flex justify-end gap-2'>
                            <button
                              onClick={() => setActiveOverride(null)}
                              className='rounded border border-slate-300 bg-white px-3 py-1 text-xs hover:bg-slate-50'
                            >
                              取消
                            </button>
                            <button
                              onClick={() => setActiveOverride(null)}
                              className='bg-brand hover:bg-brand/90 rounded px-3 py-1 text-xs text-white'
                            >
                              保存
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 唯一 */}
                  <div className='hover:border-brand/40 hover:bg-brand/5 relative flex flex-col items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-3 py-3 transition-all'>
                    <div className='flex items-center gap-2'>
                      <Toggle
                        on={constraints.unique}
                        onChange={() =>
                          setConstraints((prev) => ({
                            ...prev,
                            unique: !prev.unique
                          }))
                        }
                      />
                      <button
                        onClick={() =>
                          setActiveOverride(
                            activeOverride === 'unique' ? null : 'unique'
                          )
                        }
                        className='hover:text-brand text-slate-400 transition-colors'
                        title='添加覆盖器'
                      >
                        <PlusCircleIcon className='h-5 w-5' />
                      </button>
                    </div>
                    <p className='mt-3 text-sm font-medium text-slate-900'>
                      唯一
                    </p>

                    {activeOverride === 'unique' && (
                      <div className='absolute top-full right-0 left-0 z-10 mt-2 rounded-md border border-slate-200 bg-white p-3 shadow-lg'>
                        <div className='mb-3 flex items-center justify-between'>
                          <p className='text-xs font-semibold text-slate-700'>
                            覆盖器配置
                          </p>
                          <button
                            onClick={() => setActiveOverride(null)}
                            className='text-slate-400 hover:text-slate-600'
                          >
                            <XMarkIcon className='h-4 w-4' />
                          </button>
                        </div>
                        <div className='space-y-3'>
                          <div>
                            <label className='mb-1 block text-xs text-slate-600'>
                              IF 条件
                            </label>
                            <select className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 px-2 py-1.5 text-xs text-slate-700 outline-none focus:ring-2'>
                              <option>选择条件...</option>
                              <option>User input</option>
                              <option>User</option>
                              <option>Group</option>
                            </select>
                          </div>
                          <div>
                            <label className='mb-1 block text-xs text-slate-600'>
                              THEN 操作
                            </label>
                            <select className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 px-2 py-1.5 text-xs text-slate-700 outline-none focus:ring-2'>
                              <option>启用唯一性检查</option>
                              <option>禁用唯一性检查</option>
                            </select>
                          </div>
                          <div className='mt-3 flex justify-end gap-2'>
                            <button
                              onClick={() => setActiveOverride(null)}
                              className='rounded border border-slate-300 bg-white px-3 py-1 text-xs hover:bg-slate-50'
                            >
                              取消
                            </button>
                            <button
                              onClick={() => setActiveOverride(null)}
                              className='bg-brand hover:bg-brand/90 rounded px-3 py-1 text-xs text-white'
                            >
                              保存
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 必填（第三个） */}
                  <div className='hover:border-brand/40 hover:bg-brand/5 relative flex flex-col items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-3 py-3 transition-all'>
                    <div className='flex items-center gap-2'>
                      <Toggle
                        on={constraints.notNull}
                        onChange={() =>
                          setConstraints((prev) => ({
                            ...prev,
                            notNull: !prev.notNull
                          }))
                        }
                      />
                      <button
                        onClick={() =>
                          setActiveOverride(
                            activeOverride === 'notNull' ? null : 'notNull'
                          )
                        }
                        className='hover:text-brand text-slate-400 transition-colors'
                        title='添加覆盖器'
                      >
                        <PlusCircleIcon className='h-5 w-5' />
                      </button>
                    </div>
                    <p className='mt-3 text-sm font-medium text-slate-900'>
                      必填
                    </p>

                    {activeOverride === 'notNull' && (
                      <div className='absolute top-full right-0 left-0 z-10 mt-2 rounded-md border border-slate-200 bg-white p-3 shadow-lg'>
                        <div className='mb-3 flex items-center justify-between'>
                          <p className='text-xs font-semibold text-slate-700'>
                            覆盖器配置
                          </p>
                          <button
                            onClick={() => setActiveOverride(null)}
                            className='text-slate-400 hover:text-slate-600'
                          >
                            <XMarkIcon className='h-4 w-4' />
                          </button>
                        </div>
                        <div className='space-y-3'>
                          <div>
                            <label className='mb-1 block text-xs text-slate-600'>
                              IF 条件
                            </label>
                            <select className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 px-2 py-1.5 text-xs text-slate-700 outline-none focus:ring-2'>
                              <option>选择条件...</option>
                              <option>User input</option>
                              <option>User</option>
                              <option>Group</option>
                            </select>
                          </div>
                          <div>
                            <label className='mb-1 block text-xs text-slate-600'>
                              THEN 操作
                            </label>
                            <select className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 px-2 py-1.5 text-xs text-slate-700 outline-none focus:ring-2'>
                              <option>设置为必填</option>
                              <option>设置为可选</option>
                            </select>
                          </div>
                          <div className='mt-3 flex justify-end gap-2'>
                            <button
                              onClick={() => setActiveOverride(null)}
                              className='rounded border border-slate-300 bg-white px-3 py-1 text-xs hover:bg-slate-50'
                            >
                              取消
                            </button>
                            <button
                              onClick={() => setActiveOverride(null)}
                              className='bg-brand hover:bg-brand/90 rounded px-3 py-1 text-xs text-white'
                            >
                              保存
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 约束 Section */}
            <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
              <div className='border-b border-slate-200 px-4 py-3'>
                <h3 className='text-sm font-semibold text-slate-900'>
                  约束条件
                </h3>
                <p className='mt-1 text-xs text-slate-500'>
                  定义字段的输入验证规则
                </p>
              </div>
              <div className='space-y-4 p-4'>
                <div className='flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 p-3'>
                  <div>
                    <p className='text-sm font-medium text-slate-900'>
                      允许多个值
                    </p>
                    <p className='mt-1 text-xs text-slate-500'>
                      允许用户输入多个字符串
                    </p>
                  </div>
                  <Toggle
                    on={allowMultiple}
                    onChange={() => setAllowMultiple(!allowMultiple)}
                  />
                </div>

                <div>
                  <div className='mb-3 flex gap-2'>
                    <button className='border-brand/40 bg-brand/10 text-brand hover:bg-brand/15 flex-1 rounded-md border px-3 py-2 text-xs font-semibold transition-colors'>
                      <div className='flex items-center gap-2'>
                        <svg
                          className='h-5 w-5'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z'
                          />
                        </svg>
                        <span>用户输入</span>
                      </div>
                    </button>
                    <button className='flex-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50'>
                      <div className='flex items-center gap-2'>
                        <svg
                          className='h-5 w-5'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M4 6h16M4 10h16M4 14h16M4 18h16'
                          />
                        </svg>
                        <span>多选</span>
                      </div>
                    </button>
                  </div>

                  <div className='space-y-2'>
                    <div className='flex items-center gap-3 rounded-md border border-slate-200 bg-white p-3'>
                      <input
                        type='checkbox'
                        className='text-brand h-4 w-4 rounded border-slate-300'
                      />
                      <label className='flex-1 text-sm text-slate-700'>
                        最少长度
                      </label>
                      <div className='flex items-center gap-2'>
                        <input
                          type='number'
                          defaultValue={0}
                          className='w-16 rounded border border-slate-300 px-2 py-1 text-center text-sm'
                        />
                        <div className='flex flex-col'>
                          <button className='flex h-3 w-4 items-center justify-center text-slate-400 hover:text-slate-600'>
                            <svg
                              className='h-3 w-3'
                              fill='currentColor'
                              viewBox='0 0 20 20'
                            >
                              <path
                                fillRule='evenodd'
                                d='M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z'
                                clipRule='evenodd'
                              />
                            </svg>
                          </button>
                          <button className='flex h-3 w-4 items-center justify-center text-slate-400 hover:text-slate-600'>
                            <svg
                              className='h-3 w-3'
                              fill='currentColor'
                              viewBox='0 0 20 20'
                            >
                              <path
                                fillRule='evenodd'
                                d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'
                                clipRule='evenodd'
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className='flex items-center gap-3 rounded-md border border-slate-200 bg-white p-3'>
                      <input
                        type='checkbox'
                        className='text-brand h-4 w-4 rounded border-slate-300'
                      />
                      <label className='flex-1 text-sm text-slate-700'>
                        最大长度
                      </label>
                      <div className='flex items-center gap-2'>
                        <input
                          type='number'
                          defaultValue={0}
                          className='w-16 rounded border border-slate-300 px-2 py-1 text-center text-sm'
                        />
                        <div className='flex flex-col'>
                          <button className='flex h-3 w-4 items-center justify-center text-slate-400 hover:text-slate-600'>
                            <svg
                              className='h-3 w-3'
                              fill='currentColor'
                              viewBox='0 0 20 20'
                            >
                              <path
                                fillRule='evenodd'
                                d='M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z'
                                clipRule='evenodd'
                              />
                            </svg>
                          </button>
                          <button className='flex h-3 w-4 items-center justify-center text-slate-400 hover:text-slate-600'>
                            <svg
                              className='h-3 w-3'
                              fill='currentColor'
                              viewBox='0 0 20 20'
                            >
                              <path
                                fillRule='evenodd'
                                d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'
                                clipRule='evenodd'
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className='flex items-center gap-3 rounded-md border border-slate-200 bg-white p-3'>
                      <input
                        type='checkbox'
                        className='text-brand h-4 w-4 rounded border-slate-300'
                      />
                      <label className='flex-1 text-sm text-slate-700'>
                        正则匹配值
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'display' && (
          <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
            <p className='text-sm text-slate-500'>展示配置内容</p>
          </div>
        )}

        {activeTab === 'overrides' && (
          <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
            <p className='text-sm text-slate-500'>覆盖配置内容</p>
          </div>
        )}

        {activeTab === 'details' && (
          <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
            <p className='text-sm text-slate-500'>详情配置内容</p>
          </div>
        )}
      </div>

      {/* Preview Drawer */}
      {showPreview && (
        <>
          {/* Backdrop */}
          <div
            className='fixed inset-0 z-40 bg-slate-900/20'
            onClick={() => setShowPreview(false)}
          />

          {/* Drawer */}
          <div className='fixed top-0 right-0 bottom-0 z-50 w-[360px] overflow-y-auto border-l border-slate-200 bg-white shadow-xl'>
            <div className='p-5'>
              <div className='mb-5 flex items-center justify-between'>
                <h3 className='text-base font-semibold text-slate-900'>
                  表单预览
                </h3>
                <button
                  onClick={() => setShowPreview(false)}
                  className='rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                >
                  <XMarkIcon className='h-5 w-5' />
                </button>
              </div>

              <div className='space-y-4'>
                <div className='rounded-lg border border-slate-200 bg-slate-50 p-4'>
                  <h4 className='mb-4 text-sm font-semibold text-slate-900'>
                    [Gena] Assign Order
                  </h4>

                  <div className='space-y-4'>
                    <div>
                      <label className='mb-1.5 block text-xs font-semibold text-slate-700'>
                        [Ge-na] Order <span className='text-red-600'>*</span>
                      </label>
                      <div className='flex items-center justify-between rounded border border-slate-300 bg-white px-3 py-2'>
                        <span className='text-sm text-slate-400'>
                          选择一个选项...
                        </span>
                        <svg
                          className='h-4 w-4 text-slate-400'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M19 9l-7 7-7-7'
                          />
                        </svg>
                      </div>
                    </div>

                    <div>
                      <label className='mb-1.5 block text-xs font-semibold text-slate-700'>
                        优先级 <span className='text-red-600'>*</span>
                      </label>
                      <input
                        type='text'
                        className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:outline-none'
                        placeholder=''
                      />
                    </div>
                  </div>

                  <div className='mt-5 flex items-center justify-end gap-2'>
                    <button className='rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                      取消
                    </button>
                    <button className='rounded bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700'>
                      提交
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
