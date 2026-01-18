'use client';

import { useState } from 'react';
import { useNewSourceWizard } from '../_wizard';

/* 模拟数据 */
const categories = [
  { id: 'data-catalog', label: 'Data Catalog', icon: 'catalog' },
  { id: 'object-datasources', label: 'Object datasources', icon: 'datasource' },
  { id: 'all-projects', label: 'All projects', icon: 'folder' },
  { id: 'recent-files', label: 'Recent files', icon: 'clock' },
  { id: 'favorites', label: 'Favorites', icon: 'star' },
  { id: 'shared', label: 'Shared with you', icon: 'users' }
];

const mockItems = [
  {
    id: '1',
    name: '[Taylor] Data Connection Lesson',
    path: '/Ontologize Public-33fd9b/[Taylor] Data Connection Lesson',
    type: 'project'
  },
  {
    id: '2',
    name: '[Reference] Syncs - AWS S3',
    path: '/Ontologize Public-33fd9b/[Reference] Syncs - AWS S3',
    type: 'project'
  },
  {
    id: '3',
    name: 'Guests, Ticket Sales, and Entrances',
    path: '/Ontologize Public-33fd9b/[Reference] Ontologize Ontology Pipeline/Guests, Ticket Sales, and Entrances',
    type: 'folder'
  },
  {
    id: '4',
    name: '[Reference] Ontologize Ontology Pipeline',
    path: '/Ontologize Public-33fd9b/[Reference] Ontologize Ontology Pipeline',
    type: 'project'
  },
  {
    id: '5',
    name: '[Reference] Ontologize Cleaning Pipeline',
    path: '/Ontologize Public-33fd9b/[Reference] Ontologize Cleaning Pipeline',
    type: 'project'
  },
  {
    id: '6',
    name: '[Reference] Theme Park Syncs - AWS S3',
    path: '/Ontologize Public-33fd9b/[Reference] Theme Park Syncs - AWS S3',
    type: 'project'
  },
  {
    id: '7',
    name: '[Reference] Theme Park Syncs - Snowflake',
    path: '/Ontologize Public-33fd9b/[Reference] Theme Park Syncs - Snowflake',
    type: 'project'
  },
  {
    id: '8',
    name: 'Taylor',
    path: '/Ontologize Public-33fd9b/Taylor',
    type: 'folder'
  },
  {
    id: '9',
    name: '[Reference] Containerized Transforms',
    path: '/Ontologize Public-33fd9b/[Reference] Containerized Transforms',
    type: 'project'
  }
];

/* 图标组件 */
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
        d='M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.06-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z'
      />
    </svg>
  );
}

function ProjectIcon({ className }: { className?: string }) {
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
        d='M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 00-1.883 2.542l.857 6a2.25 2.25 0 002.227 1.932H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-1.883-2.542m-16.5 0V6A2.25 2.25 0 016 3.75h3.879a1.5 1.5 0 011.06.44l2.122 2.12a1.5 1.5 0 001.06.44H18A2.25 2.25 0 0120.25 9v.776'
      />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
    >
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        d='M8.25 4.5l7.5 7.5-7.5 7.5'
      />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
    >
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        d='M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z'
      />
    </svg>
  );
}

function CategoryIcon({
  type,
  className
}: {
  type: string;
  className?: string;
}) {
  switch (type) {
    case 'catalog':
      return (
        <svg className={className} viewBox='0 0 24 24' fill='currentColor'>
          <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' />
        </svg>
      );
    case 'datasource':
      return (
        <svg
          className={className}
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.5'
        >
          <ellipse cx='12' cy='6' rx='8' ry='3' />
          <path d='M4 6v6c0 1.657 3.582 3 8 3s8-1.343 8-3V6' />
          <path d='M4 12v6c0 1.657 3.582 3 8 3s8-1.343 8-3v-6' />
        </svg>
      );
    case 'folder':
      return <FolderIcon className={className} />;
    case 'clock':
      return (
        <svg
          className={className}
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.5'
        >
          <circle cx='12' cy='12' r='9' />
          <path d='M12 6v6l4 2' />
        </svg>
      );
    case 'star':
      return (
        <svg
          className={className}
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.5'
        >
          <path d='M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z' />
        </svg>
      );
    case 'users':
      return (
        <svg
          className={className}
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.5'
        >
          <path d='M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z' />
        </svg>
      );
    default:
      return <FolderIcon className={className} />;
  }
}

export default function NewSourceNameAndLocationPage() {
  const { state, setState } = useNewSourceWizard();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('recent-files');
  const [selectedItem, setSelectedItem] = useState<string | null>(
    state.projectLocation ? '1' : null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [breadcrumb, setBreadcrumb] = useState(['All', 'Recent files']);

  const hasLocation = Boolean(state.projectLocation);

  const handleSelectItem = (item: (typeof mockItems)[0]) => {
    setSelectedItem(item.id);
  };

  const handleConfirmSelection = () => {
    const item = mockItems.find((i) => i.id === selectedItem);
    if (item) {
      setState((s) => ({ ...s, projectLocation: item.name }));
    }
    setPickerOpen(false);
  };

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    const category = categories.find((c) => c.id === categoryId);
    setBreadcrumb(['All', category?.label || '']);
  };

  return (
    <div className='mx-auto max-w-3xl space-y-5'>
      <h1 className='text-xl font-semibold text-slate-900'>Name and Project</h1>

      {/* Source name 卡片 */}
      <div className='rounded-xl border border-slate-200 bg-white p-5 shadow-sm'>
        <div className='text-sm font-semibold text-slate-900'>Source name</div>

        <div className='mt-4'>
          <label className='block text-xs font-medium text-slate-600'>
            Name
          </label>
          <input
            value={state.name}
            onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
            placeholder='[Taylor] Data Connection Lesson AWS S3'
            className={`mt-1.5 w-full rounded-lg border px-3 py-2.5 text-sm transition outline-none ${
              state.name.trim()
                ? 'focus:border-brand focus:ring-brand/20 border-slate-300 focus:ring-2'
                : 'border-red-300 bg-red-50/30 focus:border-red-400 focus:ring-2 focus:ring-red-100'
            }`}
          />
          <p
            className={`mt-1.5 text-xs ${state.name.trim() ? 'text-slate-500' : 'text-red-600'}`}
          >
            Provide a unique, distinguishable source name that differs from
            other resources in this location.
          </p>
        </div>
      </div>

      {/* Project location 卡片 */}
      <div className='rounded-xl border border-slate-200 bg-white p-5 shadow-sm'>
        <div className='text-sm font-semibold text-slate-900'>
          Project to save Source in
        </div>

        <div className='mt-4'>
          <label className='block text-xs font-medium text-slate-600'>
            Choose a location
          </label>

          {hasLocation ? (
            /* 已选择位置 */
            <div className='mt-2 flex items-center gap-3'>
              <div className='flex items-center gap-2 text-sm text-slate-700'>
                <FolderIcon className='h-4 w-4 text-slate-400' />
                <span>{state.projectLocation}</span>
              </div>
              <button
                type='button'
                onClick={() => setPickerOpen(true)}
                className='text-brand text-sm font-medium hover:underline'
              >
                Change
              </button>
            </div>
          ) : (
            /* 未选择位置 - 显示两个按钮 */
            <div className='mt-3 flex flex-wrap items-center gap-3'>
              <button
                type='button'
                onClick={() => setPickerOpen(true)}
                className='flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50'
              >
                <FolderIcon className='h-4 w-4 text-slate-400' />
                Choose a folder in an existing Project
              </button>
              <span className='text-xs text-slate-400'>or</span>
              <button
                type='button'
                className='flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50'
              >
                <svg
                  className='h-4 w-4 text-slate-400'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                  strokeWidth='2'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M12 4.5v15m7.5-7.5h-15'
                  />
                </svg>
                Create a new Project
              </button>
            </div>
          )}

          <p className='mt-3 text-xs text-slate-500'>
            Anyone with Editor or Owner roles on your selected Project will be
            able to read or write to the data source.
          </p>
        </div>

        {/* 帮助提示 */}
        <div className='mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3'>
          <div className='flex items-center gap-2 text-sm text-slate-700'>
            <svg
              className='h-4 w-4 text-blue-500'
              fill='currentColor'
              viewBox='0 0 24 24'
            >
              <path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z' />
            </svg>
            How to choose a location for your Source
          </div>
          <button className='flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900'>
            Expand
            <ChevronRightIcon className='h-3 w-3' />
          </button>
        </div>
      </div>

      {/* Location Picker Modal */}
      {pickerOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4'>
          <div
            role='dialog'
            aria-modal='true'
            className='flex h-[600px] w-full max-w-4xl flex-col rounded-xl border border-slate-200 bg-white shadow-2xl'
          >
            {/* Header */}
            <div className='flex items-center justify-between border-b border-slate-200 px-5 py-4'>
              <h2 className='text-base font-semibold text-slate-900'>
                Name and location
              </h2>
              <button
                type='button'
                onClick={() => setPickerOpen(false)}
                className='rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600'
                aria-label='Close'
              >
                <svg
                  className='h-5 w-5'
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

            {/* Navigation + Search */}
            <div className='border-b border-slate-200 px-5 py-3'>
              <div className='flex items-center gap-3'>
                <div className='flex items-center gap-1'>
                  <button className='rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600'>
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
                        d='M15.75 19.5L8.25 12l7.5-7.5'
                      />
                    </svg>
                  </button>
                  <button className='rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600'>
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
                        d='M8.25 4.5l7.5 7.5-7.5 7.5'
                      />
                    </svg>
                  </button>
                </div>
                <div className='relative flex-1'>
                  <SearchIcon className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400' />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder='Search for anything in your enterprise...'
                    className='focus:border-brand focus:ring-brand/20 w-full rounded-lg border border-slate-300 py-2 pr-4 pl-10 text-sm transition outline-none focus:ring-2'
                  />
                </div>
              </div>

              {/* Breadcrumb */}
              <div className='mt-3 flex items-center gap-1 text-sm'>
                {breadcrumb.map((item, idx) => (
                  <div key={idx} className='flex items-center gap-1'>
                    {idx > 0 && (
                      <ChevronRightIcon className='h-3 w-3 text-slate-400' />
                    )}
                    <button
                      className={`hover:text-brand ${idx === breadcrumb.length - 1 ? 'font-medium text-slate-900' : 'text-slate-500'}`}
                    >
                      {item}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className='flex flex-1 overflow-hidden'>
              {/* Left sidebar - Categories */}
              <div className='w-56 shrink-0 overflow-y-auto border-r border-slate-200 p-4'>
                <div className='space-y-1'>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryClick(category.id)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition ${
                        selectedCategory === category.id
                          ? 'text-brand bg-blue-50'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <CategoryIcon
                        type={category.icon}
                        className='h-4 w-4 shrink-0'
                      />
                      <span className='truncate'>{category.label}</span>
                      <ChevronRightIcon className='ml-auto h-3 w-3 shrink-0 text-slate-400' />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right panel - Items */}
              <div className='flex-1 overflow-y-auto p-4'>
                <div className='space-y-1'>
                  {mockItems
                    .filter((item) =>
                      searchQuery
                        ? item.name
                            .toLowerCase()
                            .includes(searchQuery.toLowerCase())
                        : true
                    )
                    .map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleSelectItem(item)}
                        className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition ${
                          selectedItem === item.id
                            ? 'border-brand bg-blue-50'
                            : 'border-transparent hover:bg-slate-50'
                        }`}
                      >
                        <div
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition ${
                            selectedItem === item.id
                              ? 'border-brand bg-brand text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {selectedItem === item.id && (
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
                                d='M4.5 12.75l6 6 9-13.5'
                              />
                            </svg>
                          )}
                        </div>
                        {item.type === 'project' ? (
                          <ProjectIcon className='h-5 w-5 shrink-0 text-slate-400' />
                        ) : (
                          <FolderIcon className='h-5 w-5 shrink-0 text-amber-500' />
                        )}
                        <div className='min-w-0 flex-1'>
                          <div className='truncate text-sm font-medium text-slate-900'>
                            {item.name}
                          </div>
                          <div className='truncate text-xs text-slate-500'>
                            {item.path}
                          </div>
                        </div>
                        <ChevronRightIcon className='h-4 w-4 shrink-0 text-slate-300' />
                      </button>
                    ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-5 py-4'>
              <button
                type='button'
                onClick={() => setPickerOpen(false)}
                className='rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50'
              >
                Cancel
              </button>
              <button
                type='button'
                onClick={handleConfirmSelection}
                disabled={!selectedItem}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  selectedItem
                    ? 'bg-brand text-white hover:bg-blue-600'
                    : 'cursor-not-allowed bg-slate-100 text-slate-400'
                }`}
              >
                Select
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
