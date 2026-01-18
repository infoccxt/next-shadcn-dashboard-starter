'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeftIcon,
  BoltIcon,
  PlayIcon,
  WrenchScrewdriverIcon,
  DocumentDuplicateIcon,
  TrashIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { RuleEditor, RuleGroup } from '@/components/RuleEditor';

export default function ActionTypeDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [activeTab, setActiveTab] = useState('rules');
  const [ruleData, setRuleData] = useState<RuleGroup>({
    id: 'root',
    logic: 'AND',
    type: 'group',
    children: [
      {
        id: 'c1',
        type: 'condition',
        field: 'status',
        operator: 'equals',
        value: 'open'
      }
    ]
  });

  // Mock data - in a real app this would come from an API
  const actionType = {
    id,
    name: id
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    description:
      'This action allows users to modify object properties and create links.',
    status: 'Active'
  };

  const tabs = [
    { id: 'rules', label: 'Rules' },
    { id: 'parameters', label: 'Parameters' },
    { id: 'logic', label: 'Logic' },
    { id: 'security', label: 'Security' },
    { id: 'notifications', label: 'Notifications' }
  ];

  return (
    <div className='flex min-h-screen flex-col bg-slate-50'>
      {/* Header */}
      <header className='border-b border-slate-200 bg-white px-6 py-4'>
        <div className='flex flex-col gap-4'>
          <div className='flex items-center gap-2 text-sm text-slate-500'>
            <Link
              href='/app/action-types'
              className='flex items-center gap-1 hover:text-slate-900'
            >
              <ArrowLeftIcon className='h-3 w-3' />
              Action Types
            </Link>
            <span>/</span>
            <span className='font-medium text-slate-900'>
              {actionType.name}
            </span>
          </div>

          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600'>
                <BoltIcon className='h-7 w-7' />
              </div>
              <div>
                <div className='flex items-center gap-2'>
                  <h1 className='text-2xl font-semibold text-slate-900'>
                    {actionType.name}
                  </h1>
                  <span className='inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 ring-1 ring-green-600/20 ring-inset'>
                    {actionType.status}
                  </span>
                </div>
                <p className='text-sm text-slate-500'>
                  {actionType.description}
                </p>
              </div>
            </div>

            <div className='flex items-center gap-2'>
              <button className='flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'>
                <DocumentDuplicateIcon className='h-4 w-4' />
                Duplicate
              </button>
              <button className='flex items-center gap-2 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50'>
                <TrashIcon className='h-4 w-4' />
                Delete
              </button>
              <div className='mx-1 h-6 w-px bg-slate-200'></div>
              <button className='bg-brand flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-600'>
                <PlayIcon className='h-4 w-4' />
                Test Action
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className='mt-2 -mb-4 flex gap-6 border-b border-slate-200'>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`border-b-2 px-1 pb-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-brand text-brand'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className='flex-1 px-6 py-6'>
        {activeTab === 'rules' ? (
          <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
            {/* Rules Editor Area */}
            <div className='space-y-6 lg:col-span-2'>
              <div className='rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>
                <div className='mb-4 flex items-center justify-between'>
                  <h2 className='text-lg font-medium text-slate-900'>
                    Validation Rules
                  </h2>
                </div>

                <div className='space-y-4'>
                  <div className='rounded-lg border border-slate-200 p-4'>
                    <RuleEditor initialData={ruleData} onChange={setRuleData} />
                  </div>
                </div>
              </div>

              <div className='rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>
                <div className='mb-4 flex items-center justify-between'>
                  <h2 className='text-lg font-medium text-slate-900'>
                    Side Effects
                  </h2>
                  <button className='text-brand text-sm font-medium hover:text-blue-700'>
                    + Add Effect
                  </button>
                </div>
                <p className='text-sm text-slate-500'>
                  Configure actions that happen after successful submission,
                  such as notifications or webhooks.
                </p>
              </div>
            </div>

            {/* Sidebar info */}
            <div className='space-y-6'>
              <div className='rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>
                <h3 className='mb-4 text-sm font-medium text-slate-900'>
                  Action Summary
                </h3>
                <div className='space-y-3'>
                  <div className='flex items-start gap-3'>
                    <CheckCircleIcon className='mt-0.5 h-5 w-5 text-green-500' />
                    <div>
                      <p className='text-sm font-medium text-slate-900'>
                        3 Rules Configured
                      </p>
                      <p className='text-xs text-slate-500'>
                        All rules passed validation
                      </p>
                    </div>
                  </div>
                  <div className='flex items-start gap-3'>
                    <CheckCircleIcon className='mt-0.5 h-5 w-5 text-green-500' />
                    <div>
                      <p className='text-sm font-medium text-slate-900'>
                        1 Side Effect
                      </p>
                      <p className='text-xs text-slate-500'>
                        Email notification enabled
                      </p>
                    </div>
                  </div>
                </div>

                <div className='mt-6 border-t border-slate-100 pt-6'>
                  <h4 className='mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase'>
                    Affected Object Types
                  </h4>
                  <div className='flex flex-wrap gap-2'>
                    <span className='inline-flex items-center rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600'>
                      Ticket
                    </span>
                    <span className='inline-flex items-center rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600'>
                      User
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className='flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50'>
            <div className='text-center'>
              <WrenchScrewdriverIcon className='mx-auto h-12 w-12 text-slate-300' />
              <h3 className='mt-2 text-sm font-medium text-slate-900'>
                Work in Progress
              </h3>
              <p className='mt-1 text-sm text-slate-500'>
                The {tabs.find((t) => t.id === activeTab)?.label} tab content is
                coming soon.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
