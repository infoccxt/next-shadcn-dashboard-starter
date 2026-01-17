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
      <div
        className='bg-background/80 absolute inset-0 backdrop-blur-sm'
        onClick={onCancel}
      />
      <div className='border-border bg-card relative z-10 flex h-[460px] w-full max-w-4xl overflow-hidden rounded-xl border shadow-2xl'>
        <main className='bg-card flex-1'>
          <div className='text-foreground flex h-full flex-col justify-between px-6 py-5 text-xs'>
            <div>
              <div className='mb-2 flex items-center justify-between'>
                <p className='text-foreground text-sm font-semibold'>
                  Select a folder
                </p>
                <button
                  className='text-muted-foreground hover:bg-accent hover:text-foreground rounded p-1'
                  onClick={onCancel}
                >
                  <XMarkIcon className='h-4 w-4' />
                </button>
              </div>

              <div className='mb-3 flex items-center gap-2'>
                <span className='text-muted-foreground text-[11px]'>
                  Search:
                </span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder='/Ontologize Demo/Object types/Source datasets'
                  className='border-input bg-background text-foreground focus:border-ring focus:ring-ring flex-1 rounded border px-2 py-1 text-xs outline-none focus:ring-1'
                />
                <button
                  className='text-muted-foreground hover:text-foreground text-[11px]'
                  onClick={() => setSearch('')}
                >
                  Clear
                </button>
              </div>

              <div className='flex h-full'>
                <aside className='border-border bg-muted text-foreground w-40 space-y-1 border-r p-3 text-xs'>
                  <p className='text-muted-foreground font-semibold'>Browse</p>
                  <button className='text-foreground hover:bg-accent block w-full rounded px-2 py-1 text-left'>
                    Recent folders
                  </button>
                  <button className='text-foreground hover:bg-accent block w-full rounded px-2 py-1 text-left'>
                    All projects
                  </button>
                  <button className='text-foreground hover:bg-accent block w-full rounded px-2 py-1 text-left'>
                    Data catalog
                  </button>
                  <button className='text-foreground hover:bg-accent block w-full rounded px-2 py-1 text-left'>
                    Your files
                  </button>
                </aside>

                <div className='flex flex-1 flex-col p-3 text-xs'>
                  <div className='flex-1 space-y-1 overflow-y-auto'>
                    {filtered.map((path) => (
                      <button
                        key={path}
                        className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left ${
                          selected === path ? 'bg-accent' : 'hover:bg-muted'
                        }`}
                        onClick={() => setSelected(path)}
                      >
                        <div className='flex items-center gap-2'>
                          <div className='bg-muted flex h-6 w-6 items-center justify-center rounded'>
                            <CubeIcon className='text-muted-foreground h-4 w-4' />
                          </div>
                          <div className='text-foreground text-xs font-medium'>
                            {path}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className='border-border flex items-center justify-end gap-2 border-t pt-3'>
              <button
                className='border-border bg-card text-foreground hover:bg-accent rounded border px-4 py-1.5 text-[11px] font-medium'
                onClick={onCancel}
              >
                Cancel
              </button>
              <button
                className='bg-primary text-primary-foreground hover:bg-primary/90 rounded px-5 py-1.5 text-[11px] font-medium shadow-sm disabled:cursor-not-allowed disabled:opacity-50'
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
