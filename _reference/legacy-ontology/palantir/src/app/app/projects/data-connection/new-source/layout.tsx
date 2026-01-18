'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useI18n } from '@/components/layout/LanguageProvider';
import {
  NewSourceWizardProvider,
  sourceTypes,
  useNewSourceWizard
} from './_wizard';

const steps = [
  { id: 'overview', label: 'Overview' },
  { id: 'name-and-location', label: 'Name and location' }
];

function Sidebar() {
  const pathname = usePathname();
  const { state } = useNewSourceWizard();
  const { t } = useI18n();
  const activeId = pathname.split('/').slice(-1)[0];
  const sourceType = sourceTypes.find((st) => st.id === state.sourceTypeId);

  return (
    <aside className='flex w-72 flex-col border-r border-slate-200 bg-white'>
      <div className='border-b border-slate-200 px-4 py-3'>
        <Link
          href='/app/projects/data-connection'
          className='text-xs font-medium text-slate-600 hover:text-slate-900'
        >
          {t('← Back', '← 返回')}
        </Link>
      </div>

      <div className='px-4 py-4'>
        <div className='flex items-start gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-xs font-semibold text-amber-700'>
            {sourceType?.subtitle || 'SRC'}
          </div>
          <div className='min-w-0'>
            <div className='truncate text-sm font-semibold text-slate-900'>
              {state.name.trim() ? state.name : t('Untitled', '未命名')}
            </div>
            <div className='text-xs text-slate-500'>
              {sourceType?.title ?? t('Source', '数据源')}
            </div>
          </div>
        </div>
      </div>

      <nav className='flex-1 px-2 pb-4'>
        {steps.map((step, idx) => {
          const isActive = activeId === step.id;
          const stepLabels: Record<string, string> = {
            Overview: t('Overview', '概览'),
            'Name and location': t('Name and location', '名称和位置')
          };
          return (
            <Link
              key={step.id}
              href={`/app/projects/data-connection/new-source/${step.id}`}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                isActive
                  ? 'text-brand bg-blue-50'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold ${
                  isActive
                    ? 'bg-brand text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {idx + 1}
              </span>
              <span className='truncate'>
                {stepLabels[step.label] || step.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className='border-t border-slate-200 p-4'>
        <div className='rounded-lg border border-slate-200 bg-slate-50 p-3'>
          <div className='text-[11px] font-semibold text-slate-700'>
            {t('Need help?', '需要帮助？')}
          </div>
          <div className='mt-1 text-[11px] text-slate-600'>
            {t(
              'Check out the Source setup documentation.',
              '查看数据源设置文档。'
            )}
          </div>
          <div className='mt-2 flex items-center gap-2'>
            <button className='rounded border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-50'>
              {t('Open', '打开')}
            </button>
            <button className='rounded border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-50'>
              {t('Ask AIP Assist', '询问 AIP 助手')}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* 底部导航栏 - 仅在内容区显示 */
function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { state } = useNewSourceWizard();
  const { t } = useI18n();

  const activeId = pathname.split('/').slice(-1)[0];
  const currentIndex = steps.findIndex((s) => s.id === activeId);

  const prevStep = currentIndex > 0 ? steps[currentIndex - 1] : null;
  const nextStep =
    currentIndex < steps.length - 1 ? steps[currentIndex + 1] : null;
  const isLastStep = activeId === 'name-and-location';

  // 验证当前步骤是否完成
  const canContinue = (): boolean => {
    switch (activeId) {
      case 'overview':
        return true;
      case 'name-and-location':
        return state.name.trim().length > 0;
      case 'summary':
        return true;
      default:
        return true;
    }
  };

  const handleBack = () => {
    if (prevStep) {
      router.push(`/app/projects/data-connection/new-source/${prevStep.id}`);
    } else {
      router.push('/app/projects/data-connection/new-source');
    }
  };

  const handleContinue = () => {
    if (isLastStep) {
      router.push('/app/projects/data-connection');
    } else if (nextStep) {
      router.push(`/app/projects/data-connection/new-source/${nextStep.id}`);
    }
  };

  return (
    <div className='border-t border-slate-200 bg-white px-6 py-3'>
      <div className='flex items-center justify-between'>
        <button
          onClick={handleBack}
          className='rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50'
        >
          {t('Back', '返回')}
        </button>

        <div className='flex items-center gap-1.5'>
          {steps.map((step, idx) => (
            <div
              key={step.id}
              className={`h-1.5 w-1.5 rounded-full transition ${
                idx === currentIndex
                  ? 'bg-brand w-4'
                  : idx < currentIndex
                    ? 'bg-brand/40'
                    : 'bg-slate-200'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleContinue}
          disabled={!canContinue()}
          className={`flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium transition ${
            canContinue()
              ? 'bg-brand text-white hover:bg-blue-600'
              : 'cursor-not-allowed bg-slate-100 text-slate-400'
          }`}
        >
          {t('Submit', '提交')}
        </button>
      </div>
    </div>
  );
}

function WizardContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t } = useI18n();
  const isSelectSourceType =
    pathname === '/app/projects/data-connection/new-source';

  return (
    <div className='min-h-[calc(100vh-120px)] rounded-xl border border-slate-200 bg-white'>
      <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
        <div className='text-sm font-semibold text-slate-900'>
          {t('Data connection', '数据连接')}{' '}
          <span className='text-slate-400'>›</span>{' '}
          {t('New Source', '新建数据源')}
        </div>
        <Link
          href='/app/projects/data-connection'
          className='rounded border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'
        >
          {t('Cancel', '取消')}
        </Link>
      </div>

      {isSelectSourceType ? (
        <div className='p-6'>{children}</div>
      ) : (
        <div className='flex min-h-[calc(100vh-170px)]'>
          <Sidebar />
          <div className='flex min-w-0 flex-1 flex-col'>
            <div className='flex-1 overflow-y-auto bg-slate-50 p-6'>
              {children}
            </div>
            <BottomNav />
          </div>
        </div>
      )}
    </div>
  );
}

export default function NewSourceLayout({ children }: { children: ReactNode }) {
  return (
    <NewSourceWizardProvider>
      <WizardContent>{children}</WizardContent>
    </NewSourceWizardProvider>
  );
}
