'use client';

import { useState } from 'react';
import {
  ChevronDownIcon,
  ChevronUpIcon,
  EyeIcon,
  PencilIcon
} from '@heroicons/react/24/outline';

type PermissionRequirement = {
  type: 'resource' | 'object' | 'permission' | 'organization' | 'marking';
  label: string;
  value?: string | string[];
  operator?: 'any' | 'all';
};

type PermissionSet = {
  icon: typeof EyeIcon;
  title: string;
  description: string;
  requirementsDescription: string;
  requirements: PermissionRequirement[];
};

export function PermissionBreakdown() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState<
    'object-type' | 'object-instances'
  >('object-type');

  const viewPermissions: PermissionSet = {
    icon: EyeIcon,
    title: '查看对象类型',
    description: '查看对象类型架构和元数据',
    requirementsDescription: '用户必须满足以下所有要求才能查看此资源的定义。',
    requirements: [
      { type: 'resource', label: 'B', value: '' },
      { type: 'object', label: 'Test Object', value: '' },
      { type: 'permission', label: '查看者权限' },
      {
        type: 'organization',
        label: '组织',
        operator: 'any',
        value: ['Titan', 'Palantir', 'Palantir 2']
      },
      { type: 'marking', label: '标记', value: '无' }
    ]
  };

  const editPermissions: PermissionSet = {
    icon: PencilIcon,
    title: '编辑对象类型',
    description: '编辑对象类型架构定义和元数据',
    requirementsDescription: '用户必须满足以下所有要求才能编辑此资源的定义。',
    requirements: [
      { type: 'resource', label: 'B', value: '' },
      { type: 'object', label: 'Test Object', value: '' },
      { type: 'permission', label: '编辑者权限' },
      {
        type: 'organization',
        label: '组织',
        operator: 'any',
        value: ['Titan', 'Palantir', 'Palantir 2']
      },
      { type: 'marking', label: '标记', value: '无' }
    ]
  };

  const PermissionCard = ({
    permissionSet
  }: {
    permissionSet: PermissionSet;
  }) => {
    const Icon = permissionSet.icon;
    return (
      <div className='flex-1 rounded-lg border border-slate-200 bg-white'>
        <div className='flex flex-col items-center border-b border-slate-200 p-6'>
          <Icon className='mb-3 h-12 w-12 text-slate-400' />
          <h3 className='text-base font-semibold text-slate-900'>
            {permissionSet.title}
          </h3>
          <p className='mt-1 text-xs text-slate-500'>
            {permissionSet.description}
          </p>
        </div>

        <div className='p-4'>
          <p className='mb-4 text-xs text-slate-700'>
            {permissionSet.requirementsDescription}
          </p>

          <div className='space-y-2'>
            {permissionSet.requirements.map((req, index) => (
              <div key={index}>
                {req.type === 'resource' && (
                  <div className='flex items-center gap-2 rounded bg-slate-50 px-3 py-2 text-sm'>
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
                        d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                      />
                    </svg>
                    <span className='font-medium text-blue-600'>
                      {req.label}
                    </span>
                  </div>
                )}

                {req.type === 'object' && (
                  <div className='flex items-center gap-2 rounded bg-slate-50 px-3 py-2 text-sm'>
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
                        d='M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'
                      />
                    </svg>
                    <span className='text-slate-700'>[ ] {req.label}</span>
                  </div>
                )}

                {req.type === 'permission' && (
                  <div className='rounded bg-slate-100 px-3 py-2'>
                    <div className='flex items-center gap-2 text-sm'>
                      <span className='text-slate-700'>{req.label}</span>
                      <button className='text-slate-400 hover:text-slate-600'>
                        <svg
                          className='h-4 w-4'
                          fill='currentColor'
                          viewBox='0 0 20 20'
                        >
                          <path
                            fillRule='evenodd'
                            d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z'
                            clipRule='evenodd'
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}

                {req.type === 'organization' && (
                  <div className='mt-2'>
                    <div className='mb-2 px-3 text-xs text-slate-500'>AND</div>
                    <div className='rounded bg-slate-100 px-3 py-2'>
                      <div className='mb-2 flex items-center gap-2 text-sm'>
                        <span className='text-slate-700'>{req.label}</span>
                        <span className='text-slate-500'>
                          · {req.operator === 'any' ? '任意' : '全部'}
                        </span>
                        <button className='text-slate-400 hover:text-slate-600'>
                          <svg
                            className='h-4 w-4'
                            fill='currentColor'
                            viewBox='0 0 20 20'
                          >
                            <path
                              fillRule='evenodd'
                              d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z'
                              clipRule='evenodd'
                            />
                          </svg>
                        </button>
                      </div>
                      <div className='ml-2 space-y-1'>
                        {Array.isArray(req.value) &&
                          req.value.map((org, i) => (
                            <div
                              key={i}
                              className='flex items-center gap-2 text-sm text-slate-700'
                            >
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
                                  d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
                                />
                              </svg>
                              <span>{org}</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                )}

                {req.type === 'marking' && (
                  <div className='mt-2'>
                    <div className='mb-2 px-3 text-xs text-slate-500'>AND</div>
                    <div className='rounded bg-slate-100 px-3 py-2'>
                      <div className='mb-2 flex items-center gap-2 text-sm'>
                        <span className='text-slate-700'>{req.label}</span>
                        <button className='text-slate-400 hover:text-slate-600'>
                          <svg
                            className='h-4 w-4'
                            fill='currentColor'
                            viewBox='0 0 20 20'
                          >
                            <path
                              fillRule='evenodd'
                              d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z'
                              clipRule='evenodd'
                            />
                          </svg>
                        </button>
                      </div>
                      <div className='ml-2 text-sm text-slate-500'>
                        {req.value || '无'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* 折叠按钮 */}
      <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
        <button
          type='button'
          onClick={() => setIsExpanded(!isExpanded)}
          className='flex w-full items-center justify-between px-4 py-3 transition-colors hover:bg-slate-50'
        >
          <div className='flex items-center gap-2'>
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
                d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
              />
            </svg>
            <span className='text-sm font-semibold text-slate-900'>
              权限分解
            </span>
          </div>
          {isExpanded ? (
            <ChevronUpIcon className='h-5 w-5 text-slate-400' />
          ) : (
            <ChevronDownIcon className='h-5 w-5 text-slate-400' />
          )}
        </button>

        {isExpanded && (
          <div className='border-t border-slate-200 p-4'>
            <p className='mb-3 text-xs text-slate-600'>
              查看此 Action 类型的详细权限要求
            </p>
            <button
              type='button'
              onClick={() => setShowModal(true)}
              className='rounded bg-slate-900 px-4 py-2 text-sm text-white transition-colors hover:bg-slate-800'
            >
              查看详细权限
            </button>
          </div>
        )}
      </div>

      {/* 权限分解弹窗 */}
      {showModal && (
        <>
          <div
            className='fixed inset-0 z-50 bg-black/20'
            onClick={() => setShowModal(false)}
          />
          <div className='fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-full max-w-6xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-2xl'>
            {/* 标题栏 */}
            <div className='sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4'>
              <div className='flex items-center gap-2'>
                <svg
                  className='h-5 w-5 text-slate-500'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
                  />
                </svg>
                <h2 className='text-lg font-semibold text-slate-900'>
                  权限分解
                </h2>
              </div>
              <button
                type='button'
                onClick={() => setShowModal(false)}
                className='text-slate-400 hover:text-slate-600'
              >
                ×
              </button>
            </div>

            {/* 标签页 */}
            <div className='border-b border-slate-200'>
              <div className='flex px-6'>
                <button
                  type='button'
                  onClick={() => setActiveTab('object-type')}
                  className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'object-type'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  对象类型
                </button>
                <button
                  type='button'
                  onClick={() => setActiveTab('object-instances')}
                  className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'object-instances'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  对象实例
                </button>
              </div>
            </div>

            {/* 内容区域 */}
            <div className='p-6'>
              {activeTab === 'object-type' && (
                <div className='flex gap-6'>
                  <PermissionCard permissionSet={viewPermissions} />
                  <PermissionCard permissionSet={editPermissions} />
                </div>
              )}

              {activeTab === 'object-instances' && (
                <div className='py-12 text-center text-slate-500'>
                  对象实例权限内容
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
