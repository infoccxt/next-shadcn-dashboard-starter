'use client';

import { useI18n } from '@/components/layout/LanguageProvider';

/* 流程图标组件 */
function SourceIcon() {
  return (
    <svg className='h-10 w-10' viewBox='0 0 40 40' fill='none'>
      <rect
        x='4'
        y='8'
        width='32'
        height='24'
        rx='2'
        stroke='currentColor'
        strokeWidth='1.5'
        fill='none'
      />
      <line
        x1='4'
        y1='16'
        x2='36'
        y2='16'
        stroke='currentColor'
        strokeWidth='1.5'
      />
      <circle cx='10' cy='12' r='1.5' fill='currentColor' />
      <circle cx='16' cy='12' r='1.5' fill='currentColor' />
      <rect
        x='8'
        y='20'
        width='10'
        height='2'
        rx='1'
        fill='currentColor'
        opacity='0.5'
      />
      <rect
        x='8'
        y='25'
        width='16'
        height='2'
        rx='1'
        fill='currentColor'
        opacity='0.5'
      />
    </svg>
  );
}

function AgentIcon() {
  return (
    <svg className='h-10 w-10' viewBox='0 0 40 40' fill='none'>
      <circle
        cx='20'
        cy='12'
        r='6'
        stroke='currentColor'
        strokeWidth='1.5'
        fill='none'
      />
      <path
        d='M8 32c0-6.627 5.373-12 12-12s12 5.373 12 12'
        stroke='currentColor'
        strokeWidth='1.5'
        fill='none'
      />
      <path
        d='M20 20v6m-3 3h6'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
      />
    </svg>
  );
}

function SyncIcon() {
  return (
    <svg className='h-10 w-10' viewBox='0 0 40 40' fill='none'>
      <path
        d='M30 14c-2-4-6-7-11-7-7 0-12 5.5-12 12'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
      />
      <path
        d='M10 26c2 4 6 7 11 7 7 0 12-5.5 12-12'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
      />
      <path
        d='M30 8v6h-6'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M10 32v-6h6'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

function FoundryIcon() {
  return (
    <svg className='h-10 w-10' viewBox='0 0 40 40' fill='none'>
      <circle
        cx='20'
        cy='20'
        r='14'
        stroke='currentColor'
        strokeWidth='1.5'
        fill='none'
      />
      <circle
        cx='20'
        cy='20'
        r='6'
        stroke='currentColor'
        strokeWidth='1.5'
        fill='none'
      />
      <circle cx='20' cy='20' r='2' fill='currentColor' />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg className='h-4 w-4 text-slate-300' viewBox='0 0 16 16' fill='none'>
      <path
        d='M3 8h10m-4-4l4 4-4 4'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

function FlowStep({
  icon,
  label,
  sublabel,
  highlight
}: {
  icon: React.ReactNode;
  label: string;
  sublabel?: string;
  highlight?: boolean;
}) {
  return (
    <div className='flex flex-col items-center'>
      <div className={`${highlight ? 'text-brand' : 'text-slate-400'}`}>
        {icon}
      </div>
      <div
        className={`mt-2 text-[11px] font-medium tracking-wide uppercase ${highlight ? 'text-brand' : 'text-slate-500'}`}
      >
        {label}
      </div>
      {sublabel && <div className='text-[10px] text-slate-400'>{sublabel}</div>}
    </div>
  );
}

export default function NewSourceOverviewPage() {
  const { t } = useI18n();

  return (
    <div className='mx-auto max-w-3xl space-y-5'>
      {/* 主卡片 */}
      <div className='rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>
        <h2 className='text-base font-semibold text-slate-900'>
          {t("What we're going to do", '我们将要做什么')}
        </h2>

        {/* 流程图 */}
        <div className='mt-6 rounded-xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-6'>
          <div className='mb-3 flex items-center gap-2'>
            <span className='bg-brand/10 text-brand rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase'>
              {t('Source Setup', '数据源设置')}
            </span>
            <span className='text-[10px] text-teal-600'>
              {t('Current setup', '当前设置')}
            </span>
          </div>

          <div className='flex items-center justify-center gap-3 py-4'>
            <FlowStep
              icon={<SourceIcon />}
              label={t('Source', '数据源')}
              highlight
            />
            <ArrowRight />
            <FlowStep
              icon={<AgentIcon />}
              label={t('Agent /', '代理 /')}
              sublabel={t('Egress Policy', '出口策略')}
            />
            <ArrowRight />
            <FlowStep icon={<SyncIcon />} label={t('Sync', '同步任务')} />
            <ArrowRight />
            <FlowStep icon={<FoundryIcon />} label='Foundry' />
          </div>
        </div>

        {/* 步骤说明 */}
        <div className='mt-5 text-sm text-slate-700'>
          {t(
            'In this wizard, you will set up your Source via the following steps:',
            '在此向导中，您将通过以下步骤设置数据源：'
          )}
        </div>
        <ol className='mt-3 space-y-2 pl-5 text-sm text-slate-600'>
          <li className='flex items-start gap-2'>
            <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600'>
              1
            </span>
            <span>{t('Set up your source metadata', '设置数据源元数据')}</span>
          </li>
          <li className='flex items-start gap-2'>
            <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600'>
              2
            </span>
            <span>
              {t(
                'Connect to Source using your credentials',
                '使用您的凭据连接到数据源'
              )}
            </span>
          </li>
          <li className='flex items-start gap-2'>
            <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600'>
              3
            </span>
            <span>
              {t(
                'Ensure you can access the Source using either an Agent or an Egress policy',
                '确保您可以使用代理或出口策略访问数据源'
              )}
            </span>
          </li>
          <li className='flex items-start gap-2'>
            <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600'>
              4
            </span>
            <span>
              {t(
                'Confirm your Source is connected and ready to use',
                '确认您的数据源已连接并可以使用'
              )}
            </span>
          </li>
        </ol>

        {/* 注意事项 */}
        <div className='mt-5 rounded-lg bg-slate-50 p-4 text-xs leading-relaxed text-slate-500'>
          <strong className='font-medium text-slate-600'>
            {t('Note:', '注意：')}
          </strong>{' '}
          {t(
            'connecting a Source does not automatically download your data to Foundry. Data must be imported before it is used. A Sync is how you import data to Foundry, and Webhooks allow you to make user-click-driven outbound requests from applications built in Foundry. After you are done configuring your Source in this setup process, you have the option to continue by configuring a Sync or setting up a Webhook.',
            '连接数据源不会自动将数据下载到 Foundry。数据必须先导入才能使用。同步任务是您将数据导入 Foundry 的方式，Webhooks 允许您从 Foundry 中构建的应用程序发出用户点击驱动的出站请求。在此设置过程中完成数据源配置后，您可以选择继续配置同步任务或设置 Webhook。'
          )}
        </div>
      </div>

      {/* 提示条 */}
      <div className='flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3'>
        <div className='bg-brand flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white'>
          <svg
            className='h-3 w-3'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth='3'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z'
            />
          </svg>
        </div>
        <span className='text-sm text-blue-800'>
          {t(
            'Preview the information you will need by clicking on the steps in the sidebar',
            '通过点击侧边栏中的步骤预览您需要的信息'
          )}
        </span>
      </div>

      {/* 帮助卡片 */}
      <div className='rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>
        <div className='flex items-center gap-2 text-base font-semibold text-slate-900'>
          <div className='flex h-6 w-6 items-center justify-center rounded-full bg-slate-100'>
            <svg
              className='h-3.5 w-3.5 text-slate-500'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
              strokeWidth='2'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M12 2a10 10 0 100 20 10 10 0 000-20z'
              />
            </svg>
          </div>
          {t('If you need help', '如果您需要帮助')}
        </div>

        <div className='mt-4 grid gap-4 md:grid-cols-2'>
          {/* 文档卡片 */}
          <div className='group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm'>
            <div className='group-hover:bg-brand/10 group-hover:text-brand flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition'>
              <svg
                className='h-5 w-5'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25'
                />
              </svg>
            </div>
            <div className='mt-3 text-sm font-semibold text-slate-900'>
              {t('Source Documentation', '数据源文档')}
            </div>
            <div className='mt-1 text-xs text-slate-500'>
              {t(
                'Detailed guides for setting up your Source',
                '设置数据源的详细指南'
              )}
            </div>
            <button className='mt-4 flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50'>
              {t('Open Docs', '打开文档')}
              <svg
                className='h-3 w-3'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth='2'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                />
              </svg>
            </button>
          </div>

          {/* 联系管理员卡片 */}
          <div className='group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm'>
            <div className='group-hover:bg-brand/10 group-hover:text-brand flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition'>
              <svg
                className='h-5 w-5'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z'
                />
              </svg>
            </div>
            <div className='mt-3 text-sm font-semibold text-slate-900'>
              {t('Contact System Admin', '联系系统管理员')}
            </div>
            <div className='mt-1 text-xs leading-relaxed text-slate-500'>
              {t(
                'Contact your system administrator, or someone with knowledge of your source systems and databases',
                '联系您的系统管理员，或了解您的源系统和数据库的人员'
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 移除了页面内的 Back/Continue 按钮，统一由 layout 的 BottomNav 处理
