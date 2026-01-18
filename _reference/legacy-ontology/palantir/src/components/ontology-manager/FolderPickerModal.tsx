'use client';

import type React from 'react';
import { useState } from 'react';
import { CubeIcon, XMarkIcon } from '@heroicons/react/24/outline';

const MOCK_FOLDERS = [
  '/Ontologize Demo/Object types/Source datasets',
  '/Ontologize Demo/Object types/Source tables',
  '/Sales Analytics/Curated/Dimensions',
  '/Sales Analytics/Curated/Facts',
  '/Sandbox/Experiments/Ontology'
];

export type FolderPickerResult = string;

export function FolderPickerModal({
  open,
  initialValue,
  onCancel,
  onSelect
}: {
  open: boolean;
  initialValue?: string | null;
  onCancel: () => void;
  onSelect: (folder: FolderPickerResult) => void;
}) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(initialValue ?? null);

  if (!open) return null;

  const filtered = MOCK_FOLDERS.filter((path) =>
    path.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <div className='fixed inset-0 z-[120] flex items-center justify-center px-4'>
      <div className='absolute inset-0 bg-slate-900/40' onClick={onCancel} />
      <div className='relative z-10 flex h-[460px] w-full max-w-4xl overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl'>
        <main className='flex-1 bg-white'>
          <div className='flex h-full flex-col justify-between px-6 py-5 text-xs text-slate-800'>
            <div>
              <div className='mb-2 flex items-center justify-between'>
                <p className='text-sm font-semibold text-slate-900'>
                  Select a folder
                </p>
                <button
                  className='rounded p-1 text-slate-500 hover:bg-slate-100'
                  onClick={onCancel}
                >
                  <XMarkIcon className='h-4 w-4' />
                </button>
              </div>

              <div className='mb-3 flex items-center gap-2'>
                <span className='text-[11px] text-slate-600'>Search:</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder='/Ontologize Demo/Object types/Source datasets'
                  className='focus:border-brand focus:ring-brand/30 flex-1 rounded border border-slate-300 px-2 py-1 text-xs outline-none focus:ring-1'
                />
                <button
                  className='text-[11px] text-slate-500'
                  onClick={() => setSearch('')}
                >
                  Clear
                </button>
              </div>

              <div className='flex h-full'>
                <aside className='w-40 space-y-1 border-r border-slate-200 bg-slate-50 p-3 text-xs text-slate-700'>
                  <p className='font-semibold text-slate-600'>Browse</p>
                  <button className='block w-full rounded px-2 py-1 text-left text-slate-800 hover:bg-slate-100'>
                    Recent folders
                  </button>
                  <button className='block w-full rounded px-2 py-1 text-left text-slate-800 hover:bg-slate-100'>
                    All projects
                  </button>
                  <button className='block w-full rounded px-2 py-1 text-left text-slate-800 hover:bg-slate-100'>
                    Data catalog
                  </button>
                  <button className='block w-full rounded px-2 py-1 text-left text-slate-800 hover:bg-slate-100'>
                    Your files
                  </button>
                </aside>

                <div className='flex flex-1 flex-col p-3 text-xs'>
                  <div className='flex-1 space-y-1 overflow-y-auto'>
                    {filtered.map((path) => (
                      <button
                        key={path}
                        className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left ${
                          selected === path
                            ? 'bg-slate-100'
                            : 'hover:bg-slate-50'
                        }`}
                        onClick={() => setSelected(path)}
                      >
                        <div className='flex items-center gap-2'>
                          <div className='flex h-6 w-6 items-center justify-center rounded bg-slate-100'>
                            <CubeIcon className='h-4 w-4 text-slate-600' />
                          </div>
                          <div className='text-xs font-medium text-slate-900'>
                            {path}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className='flex items-center justify-end gap-2 border-t border-slate-200 pt-3'>
              <button
                className='rounded border border-slate-300 bg-white px-4 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50'
                onClick={onCancel}
              >
                Cancel
              </button>
              <button
                className='bg-brand rounded px-5 py-1.5 text-[11px] font-medium text-white shadow-sm hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300'
                disabled={!selected}
                onClick={() => {
                  if (selected) {
                    onSelect(selected);
                  }
                }}
              >
                Select folder
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
