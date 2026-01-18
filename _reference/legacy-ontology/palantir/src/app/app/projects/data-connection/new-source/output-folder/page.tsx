'use client';

import { useState } from 'react';
import { useNewSourceWizard } from '../_wizard';

function FolderIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
    >
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        d='M2.25 12.75V9A2.25 2.25 0 014.5 6.75h4.379a1.5 1.5 0 011.06.44l1.561 1.56a1.5 1.5 0 001.06.44H19.5A2.25 2.25 0 0121.75 11v1.75m-19.5 0A2.25 2.25 0 004.5 15.75h15a2.25 2.25 0 002.25-2.25m-19.5 0V18A2.25 2.25 0 004.5 20.25h15A2.25 2.25 0 0021.75 18v-4.5'
      />
    </svg>
  );
}

export default function NewSourceOutputFolderPage() {
  const { state, setState } = useNewSourceWizard();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmChecked, setConfirmChecked] = useState(false);

  const hasFolder = Boolean(state.outputFolderPath);

  return (
    <div className='mx-auto max-w-3xl space-y-5'>
      <h1 className='text-xl font-semibold text-slate-900'>Output folder</h1>

      <div className='overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
        {/* Header bar */}
        <div className='flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700'>
          <FolderIcon className='h-4 w-4 text-slate-500' />
          <span>Default output folder for syncs</span>
        </div>

        {/* Body */}
        <div className='px-10 py-10'>
          {hasFolder ? (
            <div className='flex items-start justify-between gap-8'>
              <div className='flex items-start gap-3'>
                <div className='mt-1 flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50'>
                  <FolderIcon className='h-4 w-4 text-amber-500' />
                </div>
                <div>
                  <div className='text-sm font-semibold text-slate-900'>
                    raw
                  </div>
                  <div className='mt-0.5 text-xs text-slate-500'>
                    {state.outputFolderPath}
                  </div>
                  <div className='mt-1 text-xs text-slate-500'>
                    This folder is where new syncs will be placed by default.
                  </div>
                </div>
              </div>
              <button
                type='button'
                className='rounded border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'
              >
                Change default output folder
              </button>
            </div>
          ) : (
            <div className='text-center'>
              <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-slate-300 bg-slate-50 text-slate-400'>
                <span className='text-lg font-semibold'>i</span>
              </div>
              <div className='mt-4 text-sm font-semibold text-slate-900'>
                Add a default output folder
              </div>
              <div className='mt-2 text-xs leading-relaxed text-slate-600'>
                This folder will be used as the default output folder for new
                syncs. You can generate a default output folder below or{' '}
                <button
                  type='button'
                  className='text-brand text-xs font-medium hover:underline'
                >
                  select a different default output folder
                </button>
                .
              </div>
              <button
                type='button'
                onClick={() => setConfirmOpen(true)}
                className='mt-5 rounded border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50'
              >
                Generate a new default output folder
              </button>
            </div>
          )}
        </div>
      </div>

      {confirmOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-6'>
          <div className='w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
              <div className='text-sm font-semibold text-slate-900'>
                Confirm generate new output folder
              </div>
              <button
                type='button'
                onClick={() => setConfirmOpen(false)}
                className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                aria-label='Close'
              >
                <svg
                  className='h-4 w-4'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                  strokeWidth='2'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>
            <div className='p-4 text-xs text-slate-700'>
              <div className='text-slate-600'>
                An output folder that you do not have access to may already
                exist. Please check with your administrator before generating a
                new folder.
              </div>
              <label className='mt-3 flex items-center gap-2'>
                <input
                  type='checkbox'
                  checked={confirmChecked}
                  onChange={(e) => setConfirmChecked(e.target.checked)}
                />
                <span className='text-xs text-slate-700'>
                  I understand that this folder may already exist
                </span>
              </label>
            </div>
            <div className='flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-3'>
              <button
                type='button'
                onClick={() => setConfirmOpen(false)}
                className='rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'
              >
                Cancel
              </button>
              <button
                type='button'
                disabled={!confirmChecked}
                onClick={() => {
                  setState((s) => ({
                    ...s,
                    outputFolderPath:
                      '/Ontologize Public-33fd9b/[Taylor] Data Connection Lesson/raw'
                  }));
                  setConfirmOpen(false);
                  setConfirmChecked(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold text-white ${
                  confirmChecked
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'cursor-not-allowed bg-slate-300'
                }`}
              >
                Generate a new default output folder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
