'use client';

import Link from 'next/link';
import { useNewSourceWizard } from '../_wizard';

export default function NewSourceSummaryPage() {
  const { state } = useNewSourceWizard();
  const isPostgres = state.sourceTypeId === 'postgres';
  const sourceId = isPostgres ? 'postgres' : 'aws-s3';

  return (
    <div className='mx-auto max-w-4xl space-y-5'>
      <h1 className='text-xl font-semibold text-slate-900'>Summary</h1>

      {/* What to do next */}
      <div className='overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
        <div className='border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-semibold text-slate-700'>
          What to do next
        </div>

        <div className='grid gap-4 px-5 py-5 md:grid-cols-2'>
          {/* Explore card */}
          <div className='flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4'>
            <div className='space-y-1'>
              <div className='text-sm font-semibold text-slate-900'>
                Explore and import Source data to a Foundry dataset
              </div>
              <div className='text-xs text-slate-600'>
                Explore the data available on this Source and select data to
                synchronize into a Foundry dataset.
              </div>
            </div>
            <Link
              href={`/app/projects/data-connection/sources/${sourceId}/explore`}
              className='bg-brand mt-4 inline-flex items-center justify-center rounded px-4 py-2 text-sm font-medium text-white hover:bg-blue-600'
            >
              Explore →
            </Link>
          </div>

          {/* Source page card */}
          <div className='flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4'>
            <div className='space-y-1'>
              <div className='text-sm font-semibold text-slate-900'>
                Go to Source page
              </div>
              <div className='text-xs text-slate-600'>
                Monitor Source health and syncs, and set up other types of
                syncs.
              </div>
            </div>
            <button
              type='button'
              className='mt-4 inline-flex items-center justify-center rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
            >
              Open Source →
            </button>
          </div>
        </div>
      </div>

      {/* Compact details card */}
      <div className='rounded-xl border border-slate-200 bg-white p-5'>
        <div className='text-sm font-semibold text-slate-900'>
          Source created
        </div>
        <div className='mt-3 grid gap-3 text-xs text-slate-700 md:grid-cols-2'>
          <div className='rounded border border-slate-200 bg-slate-50 p-3'>
            <div className='text-[11px] font-semibold text-slate-600'>Name</div>
            <div className='mt-1 font-medium text-slate-900'>
              {state.name || 'Untitled'}
            </div>
          </div>
          <div className='rounded border border-slate-200 bg-slate-50 p-3'>
            <div className='text-[11px] font-semibold text-slate-600'>
              Project location
            </div>
            <div className='mt-1 font-medium text-slate-900'>
              {state.projectLocation}
            </div>
          </div>
          <div className='rounded border border-slate-200 bg-slate-50 p-3'>
            <div className='text-[11px] font-semibold text-slate-600'>
              {isPostgres ? 'Host' : 'URL'}
            </div>
            <div className='mt-1 font-medium text-slate-900'>
              {isPostgres
                ? `${state.pgHostname}:${state.pgPort}/${state.pgDatabaseName}`
                : state.s3Url}
            </div>
          </div>
          <div className='rounded border border-slate-200 bg-slate-50 p-3'>
            <div className='text-[11px] font-semibold text-slate-600'>
              Output folder
            </div>
            <div className='mt-1 font-medium text-slate-900'>
              {state.outputFolderPath || 'Not configured'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
