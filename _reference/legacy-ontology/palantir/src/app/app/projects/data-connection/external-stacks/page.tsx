'use client';

import type React from 'react';
import { useI18n } from '@/components/layout/LanguageProvider';

type StackType = 'AWS' | 'Azure' | 'GCP' | 'Databricks';
type Purpose = 'Compute' | 'Egress' | 'Snapshot';
type Status = 'Authorized' | 'Pending';

type ExternalStack = {
  id: string;
  name: string;
  type: StackType;
  region: string;
  purpose: Purpose;
  status: Status;
};

// Logo SVG Components
function AWSLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      {/* AWS curved arrow logo */}
      <path
        d='M24 12C20 12 16 14 14 18C14 16 15 14 17 13C18 12 20 12 22 13C23 13 24 14 24 15C24 16 23 17 22 17C21 17 20 16 20 15C20 14 20 13 21 13C21 13 22 13 22 14C22 14 22 15 21 15C21 15 20 15 20 14C20 13 21 12 22 12C23 12 24 13 24 14C24 15 23 16 22 16C21 16 20 15 20 14C20 13 21 12 22 12C24 12 25 13 25 15C25 17 23 18 21 18C19 18 17 17 17 15C17 13 19 11 22 11C25 11 27 13 27 16C27 19 24 22 20 22C16 22 13 19 13 16C13 20 16 23 20 23C24 23 27 20 27 16C27 12 24 9 20 9C16 9 13 12 13 16C13 20 16 23 20 23C24 23 27 20 27 16C27 12 24 9 20 9C16 9 13 12 13 16'
        stroke='#FF9900'
        strokeWidth='2.5'
        strokeLinecap='round'
        fill='none'
      />
      <path
        d='M30 20L35 18L30 16'
        stroke='#FF9900'
        strokeWidth='2.5'
        strokeLinecap='round'
        strokeLinejoin='round'
        fill='none'
      />
      <circle
        cx='24'
        cy='24'
        r='18'
        stroke='#232F3E'
        strokeWidth='1.5'
        fill='none'
        opacity='0.3'
      />
    </svg>
  );
}

function AzureLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      {/* Azure cloud shape - simplified */}
      <ellipse cx='20' cy='22' rx='10' ry='7' fill='#0078D4' />
      <ellipse cx='30' cy='20' rx='8' ry='6' fill='#00BCF2' />
      <ellipse cx='14' cy='26' rx='7' ry='5' fill='#0078D4' opacity='0.7' />
    </svg>
  );
}

function GCPLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      {/* GCP logo - simplified colored segments */}
      <path
        d='M24 12C20 12 16 14 15 18C15 16 16 14 18 13C20 12 22 13 23 15C24 17 23 19 21 20C19 21 17 20 16 18'
        fill='#4285F4'
      />
      <path d='M28 18L33 16L28 14' fill='#EA4335' />
      <path
        d='M18 20C16 20 14 21 13 23C12 22 10 22 9 23C8 24 8 26 9 27C10 28 12 28 13 27C14 28 16 28 17 27C18 28 20 28 21 27C22 28 24 28 25 27C26 28 28 28 29 27C30 26 30 24 29 23C28 22 26 22 25 23C24 22 22 22 21 23C20 22 18 22 17 23C16 22 14 22 13 23'
        fill='#34A853'
      />
      <path
        d='M24 28C22 28 20 29 19 31C18 30 16 30 15 31C14 32 14 34 15 35C16 36 18 36 19 35C20 36 22 36 23 35C24 36 26 36 27 35C28 34 28 32 27 31C26 30 24 30 23 31C22 30 20 30 19 31'
        fill='#FBBC04'
      />
    </svg>
  );
}

function DatabricksLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      {/* Databricks triangle logo */}
      <path d='M24 8L12 20L24 32L36 20L24 8Z' fill='#FF3621' />
      <path d='M24 12L16 20L24 28L32 20L24 12Z' fill='#00A3E0' />
      <path d='M24 16L20 20L24 24L28 20L24 16Z' fill='#FF3621' />
      <circle cx='24' cy='20' r='2' fill='#FFFFFF' />
    </svg>
  );
}

const mockStacks: ExternalStack[] = [
  {
    id: 'us-east-compute',
    name: 'US-East-Compute',
    type: 'AWS',
    region: 'us-east-1',
    purpose: 'Compute',
    status: 'Authorized'
  },
  {
    id: 'marketing-gcp',
    name: 'Marketing-GCP-Project',
    type: 'GCP',
    region: 'us-central1',
    purpose: 'Egress',
    status: 'Authorized'
  },
  {
    id: 'eu-west-azure',
    name: 'EU-West-Azure-Stack',
    type: 'Azure',
    region: 'eu-west-2',
    purpose: 'Snapshot',
    status: 'Pending'
  },
  {
    id: 'databricks-prod',
    name: 'Databricks-Production',
    type: 'Databricks',
    region: 'us-west-2',
    purpose: 'Compute',
    status: 'Authorized'
  },
  {
    id: 'aws-snapshot-backup',
    name: 'AWS-Snapshot-Backup',
    type: 'AWS',
    region: 'ap-southeast-1',
    purpose: 'Snapshot',
    status: 'Authorized'
  }
];

const getTypeLogo = (type: StackType) => {
  const logos: Record<
    StackType,
    { bg: string; component: React.ComponentType<{ className?: string }> }
  > = {
    AWS: {
      bg: 'bg-orange-50',
      component: AWSLogo
    },
    Azure: {
      bg: 'bg-blue-50',
      component: AzureLogo
    },
    GCP: {
      bg: 'bg-red-50',
      component: GCPLogo
    },
    Databricks: {
      bg: 'bg-emerald-50',
      component: DatabricksLogo
    }
  };
  return logos[type];
};

const getPurposeBadge = (purpose: Purpose) => {
  const badges: Record<Purpose, { bg: string; text: string }> = {
    Compute: {
      bg: 'bg-blue-50',
      text: 'text-blue-700'
    },
    Egress: {
      bg: 'bg-purple-50',
      text: 'text-purple-700'
    },
    Snapshot: {
      bg: 'bg-amber-50',
      text: 'text-amber-700'
    }
  };
  return badges[purpose];
};

export default function DataConnectionExternalStacksPage() {
  const { t } = useI18n();

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <div>
          <div className='text-sm font-semibold text-slate-900'>
            {t('External stacks', '外部堆栈')}
          </div>
          <div className='text-xs text-slate-600'>
            {t(
              'Configure and manage external compute resources for Foundry operations.',
              '配置和管理 Foundry 操作所需的外部计算资源。'
            )}
          </div>
        </div>
        <button className='bg-brand rounded-lg px-3 py-2 text-sm font-medium text-white shadow hover:bg-blue-600'>
          + {t('Add stack', '添加堆栈')}
        </button>
      </div>

      {mockStacks.length === 0 ? (
        <div className='rounded-lg border border-slate-200 bg-white p-12 text-center'>
          <div className='text-sm text-slate-600'>
            {t('No external stacks configured.', '尚未配置外部堆栈。')}
          </div>
          <button className='bg-brand mt-4 rounded-lg px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-600'>
            + {t('Add your first stack', '添加第一个堆栈')}
          </button>
        </div>
      ) : (
        <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {mockStacks.map((stack) => {
            const logo = getTypeLogo(stack.type);
            const purposeBadge = getPurposeBadge(stack.purpose);

            return (
              <div
                key={stack.id}
                className='group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md'
              >
                <div className='flex items-start justify-between'>
                  <div className='flex-1'>
                    <div className='mb-3 flex items-center gap-3'>
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-lg ${logo.bg}`}
                      >
                        <logo.component className='h-8 w-8' />
                      </div>
                      <div className='flex-1'>
                        <div className='text-sm font-semibold text-slate-900'>
                          {stack.name}
                        </div>
                        <div className='mt-0.5 text-xs text-slate-500'>
                          {stack.type}
                        </div>
                      </div>
                    </div>

                    <div className='space-y-2 text-xs'>
                      <div className='flex items-center justify-between'>
                        <span className='text-slate-500'>
                          {t('Region', '区域')}:
                        </span>
                        <span className='font-medium text-slate-900'>
                          {stack.region}
                        </span>
                      </div>
                      <div className='flex items-center justify-between'>
                        <span className='text-slate-500'>
                          {t('Purpose', '用途')}:
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${purposeBadge.bg} ${purposeBadge.text}`}
                        >
                          {stack.purpose}
                        </span>
                      </div>
                      <div className='flex items-center justify-between'>
                        <span className='text-slate-500'>
                          {t('Status', '状态')}:
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                            stack.status === 'Authorized'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {stack.status === 'Authorized'
                            ? t('Authorized', '已授权')
                            : t('Pending', '待处理')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='mt-4 flex items-center gap-2 border-t border-slate-100 pt-4'>
                  <button className='flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                    {t('Configure', '配置')}
                  </button>
                  <button className='rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                    {t('View', '查看')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
