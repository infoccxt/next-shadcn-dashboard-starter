'use client';

import type React from 'react';
import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const MOCK_DATASETS = [
  {
    id: 'mysql-prod-users',
    connectionName: '用户中心（生产）',
    sourceType: 'MySQL',
    protocol: 'JDBC',
    jdbcUrl: 'jdbc:mysql://localhost:3306/production_db',
    database: 'production_db',
    table: 'users',
    updated: '5 minutes ago',
    created: '20 minutes ago',
    location: '/Connections/<username>/mysql-prod',
    type: 'Table',
    rid: '-c1a4-9802-8fcd01b0',
    size: '9 columns · 12K rows'
  },
  {
    id: 'mysql-prod-orders',
    connectionName: '订单库（生产）',
    sourceType: 'MySQL',
    protocol: 'JDBC',
    jdbcUrl: 'jdbc:mysql://localhost:3306/orders_db',
    database: 'orders_db',
    table: 'orders',
    updated: '12 minutes ago',
    created: '1 hour ago',
    location: '/Connections/<username>/mysql-orders',
    type: 'Table',
    rid: '-e4b0-9012-77ca12d9',
    size: '14 columns · 240K rows'
  },
  {
    id: 'mysql-staging-events',
    connectionName: '埋点库（测试）',
    sourceType: 'MySQL',
    protocol: 'JDBC',
    jdbcUrl: 'jdbc:mysql://localhost:3306/staging_analytics',
    database: 'staging_analytics',
    table: 'events',
    updated: '30 minutes ago',
    created: '2 days ago',
    location: '/Connections/<username>/mysql-staging',
    type: 'Table',
    rid: '-97d2-5541-11aaab3',
    size: '27 columns · 3.2M rows'
  }
];

export type DatasetPickerResult = {
  connectionName: string;
  sourceType: string;
  protocol: string;
  jdbcUrl: string;
  database: string;
  table: string;
};

export function DatasetPickerModal({
  open,
  initialSearch,
  onCancel,
  onSelect
}: {
  open: boolean;
  initialSearch?: string;
  onCancel: () => void;
  onSelect: (result: DatasetPickerResult) => void;
}) {
  const [search, setSearch] = useState(initialSearch ?? '');
  const [activeTab, setActiveTab] = useState<'everywhere' | 'recent'>(
    'everywhere'
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    MOCK_DATASETS[0]?.id ?? null
  );
  const [showHidden, setShowHidden] = useState(false);

  if (!open) return null;

  const filtered = MOCK_DATASETS.filter((d) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      d.table.toLowerCase().includes(q) ||
      d.database.toLowerCase().includes(q) ||
      d.connectionName.toLowerCase().includes(q) ||
      d.jdbcUrl.toLowerCase().includes(q)
    );
  });

  const selected =
    filtered.find((d) => d.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className='fixed inset-0 z-[120] flex items-center justify-center px-4'>
      <div
        className='bg-background/80 absolute inset-0 backdrop-blur-sm'
        onClick={onCancel}
      />
      <div className='border-border bg-card relative z-10 flex max-h-[calc(100vh-80px)] w-full max-w-5xl flex-col overflow-hidden rounded-xl border shadow-2xl'>
        <header className='border-border flex items-center justify-between border-b px-4 py-3'>
          <p className='text-foreground text-sm font-semibold'>
            Select dataset
          </p>
          <button
            className='text-muted-foreground hover:bg-accent hover:text-foreground rounded p-1'
            onClick={onCancel}
          >
            <XMarkIcon className='h-4 w-4' />
          </button>
        </header>

        <div className='border-border border-b px-4 py-2 text-xs'>
          <div className='flex items-center gap-2'>
            <button className='text-muted-foreground hover:bg-accent hover:text-foreground rounded px-1 text-lg leading-none'>
              ←
            </button>
            <button className='text-muted-foreground hover:bg-accent hover:text-foreground rounded px-1 text-lg leading-none'>
              →
            </button>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Chunks'
              className='border-input bg-background text-foreground focus:border-ring focus:ring-ring flex-1 rounded border px-2 py-1 text-xs outline-none focus:ring-1'
            />
            <button
              className='text-muted-foreground hover:text-foreground text-[11px]'
              onClick={() => setSearch('')}
            >
              Clear
            </button>
            <label className='text-foreground ml-2 inline-flex items-center gap-2 text-[11px]'>
              <input
                type='checkbox'
                className='border-input text-primary focus:ring-ring h-3 w-3 rounded'
                checked={showHidden}
                onChange={(e) => setShowHidden(e.target.checked)}
              />
              Show hidden
            </label>
          </div>

          <div className='mt-2 flex items-center gap-3'>
            <span className='text-muted-foreground text-[11px]'>Search:</span>
            <div className='flex items-center gap-1 text-[11px]'>
              <button
                className={`rounded px-2 py-0.5 ${
                  activeTab === 'everywhere'
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground hover:bg-muted'
                }`}
                onClick={() => setActiveTab('everywhere')}
              >
                Everywhere
              </button>
              <button
                className={`rounded px-2 py-0.5 ${
                  activeTab === 'recent'
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground hover:bg-muted'
                }`}
                onClick={() => setActiveTab('recent')}
              >
                Recent files
              </button>
            </div>
          </div>
        </div>

        <div className='flex min-h-0 flex-1 text-xs'>
          <aside className='border-border bg-muted text-foreground w-60 overflow-y-auto border-r p-3 text-[11px]'>
            <button className='border-border bg-card mb-3 flex w-full items-center justify-between rounded border px-2 py-1 text-left text-[11px]'>
              <span className='truncate'>Select a space...</span>
            </button>
            <div className='space-y-1'>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Recent files</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Favorites</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>All projects</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Data Catalog</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Object datasources</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Shared with you</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Your files</span>
              </button>
            </div>

            <div className='border-border mt-4 border-t pt-3 text-[11px]'>
              <p className='text-muted-foreground mb-1 font-semibold'>Type</p>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Dataset</span>
                <span className='text-muted-foreground'>17</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Pipeline Builder</span>
                <span className='text-muted-foreground'>8</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Folder</span>
                <span className='text-muted-foreground'>5</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Module</span>
                <span className='text-muted-foreground'>3</span>
              </button>
              <button className='hover:bg-accent flex w-full items-center justify-between rounded px-2 py-1 text-left'>
                <span>Code repository</span>
                <span className='text-muted-foreground'>1</span>
              </button>
            </div>
          </aside>

          <div className='border-border flex min-h-0 flex-1 flex-col border-r'>
            <div className='flex-1 overflow-y-auto'>
              {filtered.map((d) => (
                <button
                  key={d.id}
                  className={`flex w-full flex-col items-start px-4 py-2 text-left text-[11px] ${
                    selected?.id === d.id ? 'bg-accent' : 'hover:bg-muted'
                  }`}
                  onClick={() => setSelectedId(d.id)}
                >
                  <span className='text-foreground text-xs font-semibold'>
                    {d.table}
                  </span>
                  <span className='text-muted-foreground truncate text-[11px]'>
                    {d.connectionName}
                  </span>
                  <span className='text-muted-foreground truncate text-[10px]'>
                    {d.database} · {d.sourceType} · {d.protocol}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <aside className='text-foreground flex w-72 flex-col overflow-y-auto p-3 text-[11px]'>
            {selected ? (
              <>
                <p className='text-foreground mb-1 text-xs font-semibold'>
                  {selected.table}
                </p>
                <div className='border-border mb-2 flex border-b text-[11px]'>
                  <button className='border-primary text-primary border-b-2 px-2 pb-1 font-medium'>
                    About
                  </button>
                  <button className='text-muted-foreground hover:text-foreground px-2 pb-1'>
                    Columns
                  </button>
                  <button className='text-muted-foreground hover:text-foreground px-2 pb-1'>
                    Preview
                  </button>
                </div>
                <p className='text-muted-foreground mb-3 text-[11px]'>
                  No description
                </p>
                <div className='mb-3 space-y-1'>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>Type</span>
                    <span className='text-foreground'>{selected.type}</span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>Connection</span>
                    <span className='text-foreground text-right'>
                      {selected.connectionName}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>Database</span>
                    <span className='text-foreground text-right'>
                      {selected.database}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>Table</span>
                    <span className='text-foreground text-right'>
                      {selected.table}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>JDBC</span>
                    <span className='text-foreground text-right'>
                      {selected.jdbcUrl}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>Updated</span>
                    <span className='text-foreground'>{selected.updated}</span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>Created</span>
                    <span className='text-foreground'>{selected.created}</span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>Location</span>
                    <span className='text-foreground text-right'>
                      {selected.location}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>RID</span>
                    <span className='text-foreground text-[10px]'>
                      {selected.rid}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>Size</span>
                    <span className='text-foreground text-right'>
                      {selected.size}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <p className='text-muted-foreground text-[11px]'>
                No dataset selected
              </p>
            )}
          </aside>
        </div>

        <footer className='border-border flex items-center justify-end gap-2 border-t px-4 py-2 text-[11px]'>
          <button
            className='border-border bg-card text-foreground hover:bg-accent rounded border px-4 py-1.5 font-medium'
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className='bg-primary text-primary-foreground hover:bg-primary/90 rounded px-5 py-1.5 font-medium shadow-sm disabled:cursor-not-allowed disabled:opacity-50'
            disabled={!selected}
            onClick={() => {
              if (selected) {
                onSelect({
                  connectionName: selected.connectionName,
                  sourceType: selected.sourceType,
                  protocol: selected.protocol,
                  jdbcUrl: selected.jdbcUrl,
                  database: selected.database,
                  table: selected.table
                });
              }
            }}
          >
            Select
          </button>
        </footer>
      </div>
    </div>
  );
}
