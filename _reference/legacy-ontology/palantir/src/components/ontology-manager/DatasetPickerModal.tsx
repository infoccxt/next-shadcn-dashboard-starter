'use client';

import type React from 'react';
import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

// 简化版数据，模拟截图中的列表 / 预览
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
      <div className='absolute inset-0 bg-slate-900/40' onClick={onCancel} />
      <div className='relative z-10 flex max-h-[calc(100vh-80px)] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl'>
        {/* 顶部标题 */}
        <header className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
          <p className='text-sm font-semibold text-slate-900'>Select dataset</p>
          <button
            className='rounded p-1 text-slate-500 hover:bg-slate-100'
            onClick={onCancel}
          >
            <XMarkIcon className='h-4 w-4' />
          </button>
        </header>

        {/* 搜索输入行 + 筛选 */}
        <div className='border-b border-slate-200 px-4 py-2 text-xs'>
          {/* 顶部：返回箭头 + 搜索框 + Clear + Show hidden */}
          <div className='flex items-center gap-2'>
            <button className='rounded px-1 text-lg leading-none text-slate-500 hover:bg-slate-100'>
              ←
            </button>
            <button className='rounded px-1 text-lg leading-none text-slate-500 hover:bg-slate-100'>
              →
            </button>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Chunks'
              className='focus:border-brand focus:ring-brand/30 flex-1 rounded border border-slate-300 px-2 py-1 text-xs outline-none focus:ring-1'
            />
            <button
              className='text-[11px] text-slate-500 hover:text-slate-800'
              onClick={() => setSearch('')}
            >
              Clear
            </button>
            <label className='ml-2 inline-flex items-center gap-2 text-[11px] text-slate-600'>
              <input
                type='checkbox'
                className='text-brand focus:ring-brand h-3 w-3 rounded border-slate-300'
                checked={showHidden}
                onChange={(e) => setShowHidden(e.target.checked)}
              />
              Show hidden
            </label>
          </div>

          {/* 下方：Search: + Everywhere / Recent files */}
          <div className='mt-2 flex items-center gap-3'>
            <span className='text-[11px] text-slate-600'>Search:</span>
            <div className='flex items-center gap-1 text-[11px]'>
              <button
                className={`rounded px-2 py-0.5 ${
                  activeTab === 'everywhere'
                    ? 'bg-brand/10 text-brand'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setActiveTab('everywhere')}
              >
                Everywhere
              </button>
              <button
                className={`rounded px-2 py-0.5 ${
                  activeTab === 'recent'
                    ? 'bg-brand/10 text-brand'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setActiveTab('recent')}
              >
                Recent files
              </button>
            </div>
          </div>
        </div>

        {/* 主三列布局 */}
        <div className='flex min-h-0 flex-1 text-xs'>
          {/* 左侧导航 */}
          <aside className='w-60 overflow-y-auto border-r border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-800'>
            <button className='mb-3 flex w-full items-center justify-between rounded border border-slate-200 bg-white px-2 py-1 text-left text-[11px]'>
              <span className='truncate'>Select a space...</span>
            </button>
            <div className='space-y-1'>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Recent files</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Favorites</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>All projects</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Data Catalog</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Object datasources</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Shared with you</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Your files</span>
              </button>
            </div>

            {/* Type 区块 */}
            <div className='mt-4 border-t border-slate-200 pt-3 text-[11px]'>
              <p className='mb-1 font-semibold text-slate-600'>Type</p>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Dataset</span>
                <span className='text-slate-500'>17</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Pipeline Builder</span>
                <span className='text-slate-500'>8</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Folder</span>
                <span className='text-slate-500'>5</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Module</span>
                <span className='text-slate-500'>3</span>
              </button>
              <button className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-slate-100'>
                <span>Code repository</span>
                <span className='text-slate-500'>1</span>
              </button>
            </div>
          </aside>

          {/* 中间列表 */}
          <div className='flex min-h-0 flex-1 flex-col border-r border-slate-200'>
            <div className='flex-1 overflow-y-auto'>
              {filtered.map((d) => (
                <button
                  key={d.id}
                  className={`flex w-full flex-col items-start px-4 py-2 text-left text-[11px] ${
                    selected?.id === d.id ? 'bg-slate-100' : 'hover:bg-slate-50'
                  }`}
                  onClick={() => setSelectedId(d.id)}
                >
                  <span className='text-xs font-semibold text-slate-900'>
                    {d.table}
                  </span>
                  <span className='truncate text-[11px] text-slate-600'>
                    {d.connectionName}
                  </span>
                  <span className='truncate text-[10px] text-slate-500'>
                    {d.database} · {d.sourceType} · {d.protocol}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 右侧预览 */}
          <aside className='flex w-72 flex-col overflow-y-auto p-3 text-[11px] text-slate-700'>
            {selected ? (
              <>
                <p className='mb-1 text-xs font-semibold text-slate-900'>
                  {selected.table}
                </p>
                {/* Tabs */}
                <div className='mb-2 flex border-b border-slate-200 text-[11px]'>
                  <button className='border-brand text-brand border-b-2 px-2 pb-1 font-medium'>
                    About
                  </button>
                  <button className='px-2 pb-1 text-slate-500 hover:text-slate-800'>
                    Columns
                  </button>
                  <button className='px-2 pb-1 text-slate-500 hover:text-slate-800'>
                    Preview
                  </button>
                </div>
                <p className='mb-3 text-[11px] text-slate-500'>
                  No description
                </p>
                <div className='mb-3 space-y-1'>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>Type</span>
                    <span className='text-slate-800'>{selected.type}</span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>Connection</span>
                    <span className='text-right text-slate-800'>
                      {selected.connectionName}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>Database</span>
                    <span className='text-right text-slate-800'>
                      {selected.database}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>Table</span>
                    <span className='text-right text-slate-800'>
                      {selected.table}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>JDBC</span>
                    <span className='text-right text-slate-800'>
                      {selected.jdbcUrl}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>Updated</span>
                    <span className='text-slate-800'>{selected.updated}</span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>Created</span>
                    <span className='text-slate-800'>{selected.created}</span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>Location</span>
                    <span className='text-right text-slate-800'>
                      {selected.location}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>RID</span>
                    <span className='text-[10px] text-slate-800'>
                      {selected.rid}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>Size</span>
                    <span className='text-right text-slate-800'>
                      {selected.size}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <p className='text-[11px] text-slate-500'>No dataset selected</p>
            )}
          </aside>
        </div>

        {/* 底部按钮行 */}
        <footer className='flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-2 text-[11px]'>
          <button
            className='rounded border border-slate-300 bg-white px-4 py-1.5 font-medium text-slate-700 hover:bg-slate-50'
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className='bg-brand rounded px-5 py-1.5 font-medium text-white shadow-sm hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300'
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
