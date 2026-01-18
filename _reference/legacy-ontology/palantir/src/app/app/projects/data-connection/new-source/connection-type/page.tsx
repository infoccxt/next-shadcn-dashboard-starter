'use client';

import Link from 'next/link';
import { useNewSourceWizard } from '../_wizard';

/* 图标组件 */
function SourceIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 40 40' fill='none'>
      <rect
        x='6'
        y='10'
        width='28'
        height='20'
        rx='2'
        stroke='currentColor'
        strokeWidth='1.5'
      />
      <line
        x1='6'
        y1='17'
        x2='34'
        y2='17'
        stroke='currentColor'
        strokeWidth='1.5'
      />
      <circle cx='11' cy='13.5' r='1.5' fill='currentColor' />
      <circle cx='16' cy='13.5' r='1.5' fill='currentColor' />
    </svg>
  );
}

function AgentIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 40 40' fill='none'>
      <rect
        x='12'
        y='8'
        width='16'
        height='24'
        rx='2'
        stroke='currentColor'
        strokeWidth='1.5'
      />
      <line
        x1='16'
        y1='14'
        x2='24'
        y2='14'
        stroke='currentColor'
        strokeWidth='1.5'
      />
      <line
        x1='16'
        y1='18'
        x2='24'
        y2='18'
        stroke='currentColor'
        strokeWidth='1.5'
      />
      <circle cx='20' cy='26' r='2' stroke='currentColor' strokeWidth='1.5' />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
    >
      <circle cx='12' cy='12' r='10' />
      <path d='M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z' />
    </svg>
  );
}

function NetworkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
    >
      <circle cx='12' cy='5' r='2' />
      <circle cx='5' cy='19' r='2' />
      <circle cx='19' cy='19' r='2' />
      <path d='M12 7v4m0 0l-5 6m5-6l5 6' />
    </svg>
  );
}

function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
    >
      <path d='M12 15a3 3 0 100-6 3 3 0 000 6z' />
      <path d='M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z' />
    </svg>
  );
}

function InfoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 24 24' fill='currentColor'>
      <path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z' />
    </svg>
  );
}

/* 连接图示 */
function DirectDiagram() {
  return (
    <div className='flex items-center justify-center gap-2 py-4'>
      <div className='text-slate-400'>
        <SourceIcon className='h-8 w-8' />
      </div>
      <div className='flex items-center gap-1'>
        <span className='h-px w-6 border-t border-dashed border-slate-300' />
        <span className='h-px w-6 border-t border-dashed border-slate-300' />
      </div>
      <div className='border-brand bg-brand/10 text-brand flex h-8 w-8 items-center justify-center rounded-full border-2'>
        <svg
          className='h-4 w-4'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
          strokeWidth='2'
        >
          <circle cx='12' cy='12' r='3' />
        </svg>
      </div>
    </div>
  );
}

function AgentDiagram() {
  return (
    <div className='flex items-center justify-center gap-2 py-4'>
      <div className='text-slate-400'>
        <SourceIcon className='h-8 w-8' />
      </div>
      <span className='h-px w-4 border-t border-dashed border-slate-300' />
      <div className='text-slate-400'>
        <AgentIcon className='h-8 w-8' />
      </div>
      <span className='h-px w-4 border-t border-dashed border-slate-300' />
      <div className='border-brand bg-brand/10 text-brand flex h-8 w-8 items-center justify-center rounded-full border-2'>
        <svg
          className='h-4 w-4'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
          strokeWidth='2'
        >
          <circle cx='12' cy='12' r='3' />
        </svg>
      </div>
    </div>
  );
}

/* 特性项 */
function FeatureItem({
  icon,
  text,
  positive = true
}: {
  icon: React.ReactNode;
  text: string;
  positive?: boolean;
}) {
  return (
    <div className='flex items-start gap-3'>
      <div
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${positive ? 'bg-teal-50 text-teal-600' : 'bg-slate-100 text-slate-500'}`}
      >
        {icon}
      </div>
      <span className='text-sm text-slate-700'>{text}</span>
    </div>
  );
}

export default function NewSourceConnectionTypePage() {
  const { state, setState } = useNewSourceWizard();

  return (
    <div className='mx-auto max-w-5xl space-y-6'>
      <h1 className='text-xl font-semibold text-slate-900'>
        Connect to your data source
      </h1>

      <div className='grid gap-5 md:grid-cols-2'>
        {/* Direct Connection */}
        <div
          onClick={() => setState((s) => ({ ...s, connectionType: 'direct' }))}
          className={`cursor-pointer rounded-xl border-2 bg-white transition-all ${
            state.connectionType === 'direct'
              ? 'border-brand shadow-brand/10 shadow-md'
              : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
          }`}
        >
          {/* Header */}
          <div className='border-b border-slate-100 px-5 pt-4 pb-3'>
            <div className='flex items-start gap-3'>
              <div
                className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  state.connectionType === 'direct'
                    ? 'border-brand bg-brand'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {state.connectionType === 'direct' && (
                  <div className='h-2 w-2 rounded-full bg-white' />
                )}
              </div>
              <div className='flex-1'>
                <DirectDiagram />
                <div className='mt-2 text-center text-base font-semibold text-slate-900'>
                  Direct connection
                </div>
                <div className='mt-1 text-center text-sm text-slate-500'>
                  Connect directly over the internet.
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className='space-y-3 px-5 py-4'>
            <FeatureItem
              icon={<GlobeIcon className='h-3.5 w-3.5' />}
              text='Preferred when connecting to sources on public networks.'
            />
            <FeatureItem
              icon={<NetworkIcon className='h-3.5 w-3.5' />}
              text='Cannot connect to private networks or on-premises data sources.'
              positive={false}
            />
            <FeatureItem
              icon={<SettingsIcon className='h-3.5 w-3.5' />}
              text='Automatically managed.'
            />
          </div>

          {/* Info */}
          <div className='mx-5 mb-4 flex items-start gap-2.5 rounded-lg bg-blue-50 px-4 py-3'>
            <InfoIcon className='mt-0.5 h-4 w-4 shrink-0 text-blue-500' />
            <span className='text-xs leading-relaxed text-blue-800'>
              Direct connections live in Foundry and synchronizes data between
              your systems and Foundry.
            </span>
          </div>

          {/* Requirements */}
          <div className='border-t border-slate-100 px-5 py-4'>
            <div className='text-xs font-semibold text-slate-700'>
              Requirements
            </div>
            <ul className='mt-2 space-y-1.5 text-xs text-slate-600'>
              <li className='flex items-start gap-2'>
                <span className='mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400' />
                <span>
                  An allowlisted source. You may need to contact Palantir to add
                  your source to the allowlist.
                </span>
              </li>
              <li className='flex items-start gap-2'>
                <span className='mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400' />
                <span>
                  An egress policy. If you do not have the egress policy you
                  need, create one in the next step.
                </span>
              </li>
            </ul>
          </div>

          {/* Select Button */}
          <div className='px-5 pb-5'>
            <button
              type='button'
              className={`w-full rounded-lg border py-2.5 text-sm font-medium transition ${
                state.connectionType === 'direct'
                  ? 'border-brand bg-brand/5 text-brand'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {state.connectionType === 'direct' ? 'Selected' : 'Select'}
            </button>
          </div>
        </div>

        {/* Through an Agent */}
        <div
          onClick={() => setState((s) => ({ ...s, connectionType: 'agent' }))}
          className={`cursor-pointer rounded-xl border-2 bg-white transition-all ${
            state.connectionType === 'agent'
              ? 'border-brand shadow-brand/10 shadow-md'
              : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
          }`}
        >
          {/* Header */}
          <div className='border-b border-slate-100 px-5 pt-4 pb-3'>
            <div className='flex items-start gap-3'>
              <div
                className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  state.connectionType === 'agent'
                    ? 'border-brand bg-brand'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {state.connectionType === 'agent' && (
                  <div className='h-2 w-2 rounded-full bg-white' />
                )}
              </div>
              <div className='flex-1'>
                <AgentDiagram />
                <div className='mt-2 text-center text-base font-semibold text-slate-900'>
                  Through an Agent
                </div>
                <div className='mt-1 text-center text-sm text-slate-500'>
                  Connect through an Agent.
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className='space-y-3 px-5 py-4'>
            <FeatureItem
              icon={<GlobeIcon className='h-3.5 w-3.5' />}
              text='Can connect to a source on a public network.'
            />
            <FeatureItem
              icon={<NetworkIcon className='h-3.5 w-3.5' />}
              text='Can connect to private networks or on-premises data sources.'
            />
            <FeatureItem
              icon={<SettingsIcon className='h-3.5 w-3.5' />}
              text='Requires manual upgrades or maintenance.'
              positive={false}
            />
          </div>

          {/* Info */}
          <div className='mx-5 mb-4 flex items-start gap-2.5 rounded-lg bg-blue-50 px-4 py-3'>
            <InfoIcon className='mt-0.5 h-4 w-4 shrink-0 text-blue-500' />
            <span className='text-xs leading-relaxed text-blue-800'>
              An Agent connector is an application that lives on your systems
              and synchronizes data between your systems and Foundry.
            </span>
          </div>

          {/* Requirements */}
          <div className='border-t border-slate-100 px-5 py-4'>
            <div className='text-xs font-semibold text-slate-700'>
              Requirements
            </div>
            <ul className='mt-2 space-y-1.5 text-xs text-slate-600'>
              <li className='flex items-start gap-2'>
                <span className='mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400' />
                <span>
                  An Agent installed on a host that can reach your data source
                  and Foundry.
                </span>
              </li>
              <li className='flex items-start gap-2'>
                <span className='mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400' />
                <span>
                  You currently have{' '}
                  <Link href='#' className='text-brand hover:underline'>
                    0 agents
                  </Link>
                  .
                </span>
              </li>
              <li className='flex items-start gap-2'>
                <span className='mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400' />
                <span>
                  If you don&apos;t have the agent you need, we will create one
                  in the next step.
                </span>
              </li>
            </ul>
          </div>

          {/* Select Button */}
          <div className='px-5 pb-5'>
            <button
              type='button'
              className={`w-full rounded-lg border py-2.5 text-sm font-medium transition ${
                state.connectionType === 'agent'
                  ? 'border-brand bg-brand/5 text-brand'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {state.connectionType === 'agent' ? 'Selected' : 'Select'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
