'use client';

import { use } from 'react';
import Link from 'next/link';
import {
  ArrowLeftIcon,
  Squares2X2Icon,
  PencilSquareIcon,
  ChatBubbleBottomCenterTextIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';

export default function WorkshopAppPage({
  params
}: {
  params: Promise<{ id: string; appId: string }>;
}) {
  const { id, appId } = use(params);

  const { t } = useI18n();
  return (
    <div className='flex h-screen flex-col bg-slate-50'>
      <header className='border-b border-slate-200 bg-white px-4 py-3'>
        <div className='flex items-center justify-between gap-4'>
          <div className='flex items-center gap-3'>
            <Link
              href={`/app/projects/${id}`}
              className='rounded p-1 hover:bg-slate-100'
            >
              <ArrowLeftIcon className='h-5 w-5 text-slate-600' />
            </Link>
            <div>
              <p className='text-xs font-medium text-slate-500'>Workshop</p>
              <h1 className='text-base font-semibold text-slate-900'>
                Ontology Augmented Generation App
              </h1>
              <p className='text-[11px] text-slate-500'>
                /{id}/{appId}
              </p>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'>
              Save
            </button>
            <button className='bg-brand rounded-md px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'>
              Save & publish
            </button>
          </div>
        </div>
      </header>

      <div className='flex flex-1 overflow-hidden'>
        <aside className='w-64 border-r border-slate-200 bg-white p-4'>
          <div className='flex items-center gap-2 text-xs font-semibold text-slate-500'>
            <Squares2X2Icon className='h-4 w-4' />
            Layout
          </div>
          <div className='mt-4 space-y-3 text-xs text-slate-700'>
            <div className='rounded-md border border-slate-200 px-3 py-2'>
              <p className='font-semibold text-slate-900'>Section: Input</p>
              <p className='mt-1 text-[11px] text-slate-500'>
                Text input • User Question
              </p>
            </div>
            <div className='rounded-md border border-slate-200 px-3 py-2'>
              <p className='font-semibold text-slate-900'>Section: Results</p>
              <p className='mt-1 text-[11px] text-slate-500'>
                Object list • Relevant Chunks
              </p>
              <p className='mt-1 text-[11px] text-slate-500'>
                Vertex graph • Knowledge Graph Template
              </p>
            </div>
            <div className='rounded-md border border-slate-200 px-3 py-2'>
              <p className='font-semibold text-slate-900'>Section: Response</p>
              <p className='mt-1 text-[11px] text-slate-500'>
                Markdown • AIP Response
              </p>
            </div>
          </div>
        </aside>

        <main className='flex flex-1 flex-col gap-6 overflow-auto p-6'>
          <section className='rounded-xl border border-slate-200 bg-white p-4'>
            <p className='text-xs font-semibold text-slate-500'>
              User Question
            </p>
            <div className='mt-2 flex items-center gap-2'>
              <PencilSquareIcon className='h-4 w-4 text-slate-400' />
              <input
                type='text'
                placeholder='Ask a question about your documents...'
                className='w-full rounded-md border border-slate-300 px-3 py-2 text-sm'
              />
            </div>
          </section>

          <section className='grid gap-4 lg:grid-cols-2'>
            <div className='rounded-xl border border-slate-200 bg-white p-4'>
              <p className='text-xs font-semibold text-slate-500'>
                Relevant Chunks
              </p>
              <div className='mt-3 space-y-2 text-xs text-slate-700'>
                {[1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className='rounded-md border border-slate-200 bg-slate-50 px-3 py-2'
                  >
                    Chunk #{idx} • Summary snippet from Articles
                  </div>
                ))}
              </div>
            </div>
            <div className='rounded-xl border border-slate-200 bg-white p-4'>
              <p className='text-xs font-semibold text-slate-500'>
                {t('Knowledge Graph', '知识图')}
              </p>
              <div className='mt-3 flex h-48 items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-500'>
                Vertex graph visualization
              </div>
              <div className='mt-3 flex items-center justify-between border-t border-slate-200 pt-3 text-[11px] text-slate-500'>
                <span>{t('Selection preview', '选择预览')}</span>
                <button className='text-[11px] font-semibold text-slate-600 hover:text-slate-900'>
                  {t('Add selected', '添加所选')} (12)
                </button>
              </div>
              <div className='mt-2 flex flex-wrap gap-2 text-[11px] text-slate-600'>
                {['T Cell', 'Tuberculosis', 'NTDs', 'WHO'].map((label) => (
                  <span
                    key={label}
                    className='rounded-full bg-slate-100 px-2 py-0.5'
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className='rounded-xl border border-slate-200 bg-white p-4'>
            <div className='flex items-center gap-2 text-xs font-semibold text-slate-500'>
              <ChatBubbleBottomCenterTextIcon className='h-4 w-4' />
              AIP Response
            </div>
            <div className='mt-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700'>
              The response generated by your Ontology Augmented Generation
              function will appear here.
            </div>
          </section>
        </main>

        <aside className='w-72 border-l border-slate-200 bg-white p-4'>
          <p className='text-xs font-semibold text-slate-500'>Configuration</p>
          <div className='mt-4 space-y-3 text-xs text-slate-700'>
            <div className='rounded-md border border-slate-200 px-3 py-2'>
              <p className='text-[11px] font-semibold text-slate-500'>Widget</p>
              <p className='mt-1 text-sm font-semibold text-slate-900'>
                Text input
              </p>
            </div>
            <div className='rounded-md border border-slate-200 px-3 py-2'>
              <p className='text-[11px] font-semibold text-slate-500'>
                Variable
              </p>
              <p className='mt-1 text-sm font-semibold text-slate-900'>
                User Question
              </p>
            </div>
            <div className='rounded-md border border-slate-200 px-3 py-2 text-[11px] text-slate-500'>
              Bind the Object list and Graph widgets to the Relevant Chunks
              object set.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
