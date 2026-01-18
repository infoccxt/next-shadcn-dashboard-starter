'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ChevronDownIcon,
  InformationCircleIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

export default function CreateLinkTypePage() {
  const [leftObjectType, setLeftObjectType] = useState<string>('');
  const [rightObjectType, setRightObjectType] = useState<string>('');
  const [leftCardinality, setLeftCardinality] = useState<'one' | 'many'>(
    'many'
  );
  const [rightCardinality, setRightCardinality] = useState<'one' | 'many'>(
    'one'
  );
  const [foreignKeyProperty, setForeignKeyProperty] = useState<string>('');
  const [primaryKeyProperty, setPrimaryKeyProperty] = useState<string>('');
  const [linkName, setLinkName] = useState('');
  const [linkPluralName, setLinkPluralName] = useState('');
  const [linkVisibility, setLinkVisibility] = useState('Normal');
  const [targetVisibility, setTargetVisibility] = useState('Normal');
  const [linkApiName, setLinkApiName] = useState('');
  const [objectTypePickerSide, setObjectTypePickerSide] = useState<
    'left' | 'right' | null
  >(null);
  const [objectTypeSearch, setObjectTypeSearch] = useState('');
  const [foreignKeyPickerOpen, setForeignKeyPickerOpen] = useState(false);
  const [primaryKeyPickerOpen, setPrimaryKeyPickerOpen] = useState(false);
  const [leftVisibilityOpen, setLeftVisibilityOpen] = useState(false);
  const [rightVisibilityOpen, setRightVisibilityOpen] = useState(false);

  const objectTypeOptions = [
    'Customer',
    'Dining Establishment',
    'Dining Transaction',
    'Dining Transactions Clean Polars',
    'Entrance',
    'Guest',
    'Inventory Item',
    'Location',
    'Location Material Inventory',
    'Material',
    'Menu Item',
    'Purchase Order Movement',
    'Retail Establishment',
    'Retail Transaction',
    'Ride',
    'Sales Order Movement',
    'Sales Requirement'
  ];

  const propertyOptions = [
    'Issue Id',
    'Car Id',
    'Reported Date',
    'Status',
    'Priority'
  ];

  const visibilityOptions = ['Normal', 'Internal only', 'Hidden'];

  return (
    <div className='space-y-4'>
      {/* 顶部栏 */}
      <header className='app-card px-4 py-3'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <Link
              href='/app/ontology-manager'
              className='text-brand text-xs font-medium hover:underline'
            >
              ← Back to Ontology Manager
            </Link>
            <div className='flex items-center gap-2 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-600'>
              <span>Status</span>
              <span className='rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800'>
                Experimental
              </span>
            </div>
          </div>
          <div className='flex items-center gap-3 text-xs text-slate-600'>
            <div className='flex items-center gap-1'>
              <span className='text-[11px] text-slate-500'>ID</span>
              <span className='rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-700'>
                (set on save)
              </span>
            </div>
            <div className='flex items-center gap-1'>
              <span className='text-[11px] text-slate-500'>RID</span>
              <span className='rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-700'>
                Set on save
              </span>
            </div>
            <button className='bg-brand ml-4 rounded-md px-4 py-1.5 text-xs font-medium text-white shadow hover:bg-blue-600'>
              Save
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区域 */}
      <div className='grid gap-4 lg:grid-cols-[300px_minmax(0,_1fr)]'>
        {/* 左侧导航 */}
        <aside className='app-panel flex flex-col gap-4 p-3 lg:sticky lg:top-6 lg:self-start'>
          <div className='flex items-center gap-2'>
            <span className='text-sm font-semibold text-slate-800'>
              Discover
            </span>
          </div>

          <div className='flex-1 text-xs text-slate-700'>
            <div className='space-y-2'>
              {[1, 2].map((idx) => (
                <div
                  key={idx}
                  className='flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-3 py-2'
                >
                  <div>
                    <p className='text-[11px] font-medium text-slate-700'>
                      No object type defined
                    </p>
                    <p className='text-[11px] text-slate-500'>
                      No object selected
                    </p>
                  </div>
                  {idx === 2 && (
                    <span className='h-4 w-4 rounded-full bg-amber-100 text-center text-[10px] font-semibold text-amber-700'>
                      !
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className='mt-6 space-y-1 text-sm'>
              <button className='app-nav-item app-nav-item-active'>
                <span className='h-4 w-4 rounded bg-slate-200' />
                Overview
              </button>
              <button className='app-nav-item'>
                <span className='h-4 w-4 rounded bg-slate-200' />
                Security
              </button>
              <button className='app-nav-item'>
                <span className='h-4 w-4 rounded bg-slate-200' />
                Datasources
              </button>
              <button className='app-nav-item cursor-not-allowed opacity-50 hover:bg-transparent'>
                <span className='h-4 w-4 rounded bg-slate-100' />
                Usage
              </button>
            </div>
          </div>
        </aside>

        {/* 右侧主区域 */}
        <section className='min-w-0 space-y-4'>
          {/* 状态卡片 */}
          <section className='space-y-3 rounded-xl border border-slate-200 bg-white px-4 py-4 text-xs shadow-sm'>
            <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
              Status
            </p>
            <div className='space-y-2'>
              <div className='flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-3 py-2'>
                <span className='text-[11px] text-slate-700'>Status</span>
                <span className='rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800'>
                  Experimental
                </span>
              </div>
              <div className='flex items-center gap-2 text-[11px] text-slate-500'>
                <InformationCircleIcon className='h-4 w-4 text-slate-400' />
                <span>
                  Use link types to model relationships between object types.
                </span>
              </div>
            </div>
          </section>

          {/* 对象类型配置区域 */}
          <section className='space-y-4'>
            <div className='grid gap-4 lg:grid-cols-2'>
              {/* 左侧对象类型配置 */}
              <div className='space-y-3 rounded-xl border border-slate-200 bg-white px-4 py-4 text-xs shadow-sm'>
                <div className='mb-1 flex items-center justify-between'>
                  <p className='text-[11px] font-semibold text-slate-600'>
                    Source object type
                  </p>
                  <span className='rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800'>
                    Experimental
                  </span>
                </div>
                <div className='relative'>
                  <button
                    className='flex w-full items-center justify-between rounded border border-slate-300 bg-slate-50 px-3 py-2 text-left text-xs text-slate-700'
                    onClick={() =>
                      setObjectTypePickerSide(
                        objectTypePickerSide === 'left' ? null : 'left'
                      )
                    }
                  >
                    <span>{leftObjectType || 'Choose an object type'}</span>
                    <ChevronDownIcon className='h-4 w-4 text-slate-500' />
                  </button>

                  {objectTypePickerSide === 'left' && (
                    <div className='absolute left-0 z-20 mt-1 w-[480px] rounded-lg border border-slate-200 bg-white text-xs shadow-2xl'>
                      <div className='border-b border-slate-200 px-3 py-2 text-[11px] font-medium text-slate-800'>
                        Choose an object type
                      </div>
                      <div className='space-y-3 px-3 py-3 text-xs text-slate-700'>
                        <div className='relative'>
                          <MagnifyingGlassIcon className='pointer-events-none absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-slate-400' />
                          <input
                            value={objectTypeSearch}
                            onChange={(e) =>
                              setObjectTypeSearch(e.target.value)
                            }
                            placeholder='Search...'
                            className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-300 bg-white py-1.5 pr-3 pl-7 text-xs text-slate-900 outline-none focus:ring-2'
                          />
                        </div>
                        <div className='flex items-center gap-2 text-[11px]'>
                          <button className='rounded border border-slate-300 bg-slate-50 px-2 py-1 text-slate-700'>
                            Group
                          </button>
                          <button className='rounded border border-slate-300 bg-slate-50 px-2 py-1 text-slate-700'>
                            Status
                          </button>
                          <button
                            className='text-slate-500 hover:text-slate-700'
                            onClick={() => setObjectTypeSearch('')}
                          >
                            Clear filters
                          </button>
                        </div>
                        <div>
                          <p className='mb-1 text-[11px] font-semibold text-slate-500'>
                            Recents
                          </p>
                          <div className='max-h-64 overflow-y-auto'>
                            {objectTypeOptions
                              .filter((o) =>
                                o
                                  .toLowerCase()
                                  .includes(objectTypeSearch.toLowerCase())
                              )
                              .map((option) => (
                                <button
                                  key={option}
                                  onClick={() => {
                                    setLeftObjectType(option);
                                    setObjectTypePickerSide(null);
                                  }}
                                  className='flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-slate-50'
                                >
                                  <span className='flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-[10px]'>
                                    OT
                                  </span>
                                  <span>{option}</span>
                                </button>
                              ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className='mt-2 space-y-2'>
                  <p className='text-[11px] font-semibold text-slate-600'>
                    Cardinality
                  </p>
                  <div className='flex items-center gap-4'>
                    <label className='flex items-center gap-1 text-[11px] text-slate-700'>
                      <input
                        type='radio'
                        name='cardinality-left'
                        checked={leftCardinality === 'one'}
                        onChange={() => setLeftCardinality('one')}
                        className='h-3 w-3'
                      />
                      One
                    </label>
                    <label className='flex items-center gap-1 text-[11px] text-slate-700'>
                      <input
                        type='radio'
                        name='cardinality-left'
                        checked={leftCardinality === 'many'}
                        onChange={() => setLeftCardinality('many')}
                        className='h-3 w-3'
                      />
                      Many
                    </label>
                  </div>
                </div>

                <div className='mt-2 space-y-2'>
                  <p className='text-[11px] font-semibold text-slate-600'>
                    Foreign key
                  </p>
                  <div className='relative'>
                    <button
                      className='flex w-full items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-left text-xs text-slate-700'
                      onClick={() => setForeignKeyPickerOpen((v) => !v)}
                    >
                      <span>{foreignKeyProperty || 'Choose a property'}</span>
                      <ChevronDownIcon className='h-4 w-4 text-slate-500' />
                    </button>
                    {foreignKeyPickerOpen && (
                      <div className='absolute left-0 z-20 mt-1 w-80 rounded-md border border-slate-200 bg-white text-xs shadow-lg'>
                        <div className='border-b border-slate-200 px-3 py-2 text-[11px] font-medium text-slate-800'>
                          Choose a property
                        </div>
                        <div className='max-h-56 overflow-y-auto px-2 py-2'>
                          {propertyOptions.map((prop) => (
                            <button
                              key={prop}
                              onClick={() => {
                                setForeignKeyProperty(prop);
                                setForeignKeyPickerOpen(false);
                              }}
                              className='flex w-full items-center gap-2 rounded px-2 py-1.5 text-left hover:bg-slate-50'
                            >
                              <span className='flex h-5 w-8 items-center justify-center rounded bg-slate-100 text-[10px] font-semibold text-slate-600'>
                                {prop === 'Reported Date' ? 'DATE' : 'STR'}
                              </span>
                              <span>{prop}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className='mt-3 space-y-2'>
                  <label className='space-y-1'>
                    <span className='text-[11px] font-semibold text-slate-600'>
                      Name
                    </span>
                    <input
                      value={linkName}
                      onChange={(e) => setLinkName(e.target.value)}
                      placeholder='Type here...'
                      className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none'
                    />
                  </label>
                  <label className='space-y-1'>
                    <span className='text-[11px] font-semibold text-slate-600'>
                      Plural Name
                    </span>
                    <input
                      value={linkPluralName}
                      onChange={(e) => setLinkPluralName(e.target.value)}
                      placeholder='Type here...'
                      className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none'
                    />
                  </label>
                  <label className='space-y-1'>
                    <span className='text-[11px] font-semibold text-slate-600'>
                      Visibility
                    </span>
                    <div className='relative'>
                      <button
                        className='flex w-full items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-left text-xs text-slate-700'
                        onClick={() => setLeftVisibilityOpen((v) => !v)}
                      >
                        <span>{linkVisibility}</span>
                        <ChevronDownIcon className='h-4 w-4 text-slate-500' />
                      </button>
                      {leftVisibilityOpen && (
                        <div className='absolute left-0 z-20 mt-1 w-40 rounded-md border border-slate-200 bg-white text-xs shadow-lg'>
                          {visibilityOptions.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => {
                                setLinkVisibility(opt);
                                setLeftVisibilityOpen(false);
                              }}
                              className='flex w-full items-center px-3 py-1.5 text-left hover:bg-slate-50'
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </label>
                  <label className='space-y-1'>
                    <span className='text-[11px] font-semibold text-slate-600'>
                      API name
                    </span>
                    <input
                      value={linkApiName}
                      onChange={(e) => setLinkApiName(e.target.value)}
                      placeholder='Type here...'
                      className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none'
                    />
                  </label>
                  <div className='space-y-1'>
                    <p className='text-[11px] font-semibold text-slate-600'>
                      Type classes
                    </p>
                    <button className='flex w-full items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-left text-xs text-slate-700'>
                      <span className='text-brand'>+ Add new type class</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 右侧已选择对象类型卡片 */}
              <div className='space-y-3 rounded-xl border border-slate-200 bg-white px-4 py-4 text-xs shadow-sm'>
                <div className='mb-1 flex items-center justify-between'>
                  <p className='text-[11px] font-semibold text-slate-600'>
                    Target object type
                  </p>
                  <span className='rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800'>
                    Experimental
                  </span>
                </div>

                <div className='relative'>
                  <button
                    className='flex w-full items-center justify-between rounded border border-slate-300 bg-slate-50 px-3 py-2 text-left text-xs text-slate-700'
                    onClick={() =>
                      setObjectTypePickerSide(
                        objectTypePickerSide === 'right' ? null : 'right'
                      )
                    }
                  >
                    <span>{rightObjectType || 'Choose an object type'}</span>
                    <ChevronDownIcon className='h-4 w-4 text-slate-500' />
                  </button>

                  {objectTypePickerSide === 'right' && (
                    <div className='absolute left-0 z-20 mt-1 w-[480px] rounded-lg border border-slate-200 bg-white text-xs shadow-2xl'>
                      <div className='border-b border-slate-200 px-3 py-2 text-[11px] font-medium text-slate-800'>
                        Choose an object type
                      </div>
                      <div className='space-y-3 px-3 py-3 text-xs text-slate-700'>
                        <div className='relative'>
                          <MagnifyingGlassIcon className='pointer-events-none absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-slate-400' />
                          <input
                            value={objectTypeSearch}
                            onChange={(e) =>
                              setObjectTypeSearch(e.target.value)
                            }
                            placeholder='Search...'
                            className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-300 bg-white py-1.5 pr-3 pl-7 text-xs text-slate-900 outline-none focus:ring-2'
                          />
                        </div>
                        <div className='flex items-center gap-2 text-[11px]'>
                          <button className='rounded border border-slate-300 bg-slate-50 px-2 py-1 text-slate-700'>
                            Group
                          </button>
                          <button className='rounded border border-slate-300 bg-slate-50 px-2 py-1 text-slate-700'>
                            Status
                          </button>
                          <button
                            className='text-slate-500 hover:text-slate-700'
                            onClick={() => setObjectTypeSearch('')}
                          >
                            Clear filters
                          </button>
                        </div>
                        <div>
                          <p className='mb-1 text-[11px] font-semibold text-slate-500'>
                            Recents
                          </p>
                          <div className='max-h-64 overflow-y-auto'>
                            {objectTypeOptions
                              .filter((o) =>
                                o
                                  .toLowerCase()
                                  .includes(objectTypeSearch.toLowerCase())
                              )
                              .map((option) => (
                                <button
                                  key={option}
                                  onClick={() => {
                                    setRightObjectType(option);
                                    setObjectTypePickerSide(null);
                                  }}
                                  className='flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-slate-50'
                                >
                                  <span className='flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-[10px]'>
                                    OT
                                  </span>
                                  <span>{option}</span>
                                </button>
                              ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className='mt-2 space-y-2'>
                  <p className='text-[11px] font-semibold text-slate-600'>
                    Cardinality
                  </p>
                  <div className='flex items-center gap-4'>
                    <label className='flex items-center gap-1 text-[11px] text-slate-700'>
                      <input
                        type='radio'
                        name='cardinality-right'
                        checked={rightCardinality === 'one'}
                        onChange={() => setRightCardinality('one')}
                        className='h-3 w-3'
                      />
                      One
                    </label>
                    <label className='flex items-center gap-1 text-[11px] text-slate-700'>
                      <input
                        type='radio'
                        name='cardinality-right'
                        checked={rightCardinality === 'many'}
                        onChange={() => setRightCardinality('many')}
                        className='h-3 w-3'
                      />
                      Many
                    </label>
                  </div>
                </div>

                <div className='mt-2 space-y-2'>
                  <p className='text-[11px] font-semibold text-slate-600'>
                    Primary key
                  </p>
                  <div className='relative'>
                    <button
                      className='flex w-full items-center justify-between rounded border border-slate-200 bg-slate-50 px-3 py-2 text-left text-[11px] text-slate-700'
                      onClick={() => setPrimaryKeyPickerOpen((v) => !v)}
                    >
                      <span className='inline-flex h-5 w-8 items-center justify-center rounded bg-slate-100 text-[10px] font-semibold text-slate-600'>
                        STR
                      </span>
                      <span className='flex-1 px-2 text-left'>
                        {primaryKeyProperty || 'Choose primary key'}
                      </span>
                      <ChevronDownIcon className='h-4 w-4 text-slate-500' />
                    </button>
                    {primaryKeyPickerOpen && (
                      <div className='absolute left-0 z-20 mt-1 w-80 rounded-md border border-slate-200 bg-white text-xs shadow-lg'>
                        <div className='border-b border-slate-200 px-3 py-2 text-[11px] font-medium text-slate-800'>
                          Choose primary key
                        </div>
                        <div className='max-h-56 overflow-y-auto px-2 py-2'>
                          {propertyOptions.map((prop) => (
                            <button
                              key={prop}
                              onClick={() => {
                                setPrimaryKeyProperty(prop);
                                setPrimaryKeyPickerOpen(false);
                              }}
                              className='flex w-full items-center gap-2 rounded px-2 py-1.5 text-left hover:bg-slate-50'
                            >
                              <span className='flex h-5 w-8 items-center justify-center rounded bg-slate-100 text-[10px] font-semibold text-slate-600'>
                                {prop === 'Reported Date' ? 'DATE' : 'STR'}
                              </span>
                              <span>{prop}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className='mt-3 space-y-2'>
                  <label className='space-y-1'>
                    <span className='text-[11px] font-semibold text-slate-600'>
                      Name
                    </span>
                    <input
                      placeholder='Type here...'
                      className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none'
                    />
                  </label>
                  <label className='space-y-1'>
                    <span className='text-[11px] font-semibold text-slate-600'>
                      Visibility
                    </span>
                    <div className='relative'>
                      <button
                        className='flex w-full items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-left text-xs text-slate-700'
                        onClick={() => setRightVisibilityOpen((v) => !v)}
                      >
                        <span>{targetVisibility}</span>
                        <ChevronDownIcon className='h-4 w-4 text-slate-500' />
                      </button>
                      {rightVisibilityOpen && (
                        <div className='absolute left-0 z-20 mt-1 w-40 rounded-md border border-slate-200 bg-white text-xs shadow-lg'>
                          {visibilityOptions.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => {
                                setTargetVisibility(opt);
                                setRightVisibilityOpen(false);
                              }}
                              className='flex w-full items-center px-3 py-1.5 text-left hover:bg-slate-50'
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </label>
                  <label className='space-y-1'>
                    <span className='text-[11px] font-semibold text-slate-600'>
                      API name
                    </span>
                    <input
                      placeholder='Type here...'
                      className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none'
                    />
                  </label>
                  <div className='space-y-1'>
                    <p className='text-[11px] font-semibold text-slate-600'>
                      Type classes
                    </p>
                    <button className='flex w-full items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-left text-xs text-slate-700'>
                      <span className='text-brand'>+ Add new type class</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 对象类型选择面板 */}
          {objectTypePickerSide && (
            <>
              <div
                className='fixed inset-0 z-40 bg-slate-900/20'
                onClick={() => setObjectTypePickerSide(null)}
              />
              <div className='fixed top-32 left-1/2 z-50 w-[520px] -translate-x-1/2 rounded-lg border border-slate-200 bg-white shadow-2xl'>
                <div className='border-b border-slate-200 px-4 py-2 text-xs font-medium text-slate-800'>
                  Choose an object type
                </div>
                <div className='space-y-3 px-4 py-3 text-xs text-slate-700'>
                  <div className='relative'>
                    <MagnifyingGlassIcon className='pointer-events-none absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-slate-400' />
                    <input
                      value={objectTypeSearch}
                      onChange={(e) => setObjectTypeSearch(e.target.value)}
                      placeholder='Search...'
                      className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-300 bg-white py-1.5 pr-3 pl-7 text-xs text-slate-900 outline-none focus:ring-2'
                    />
                  </div>
                  <div className='flex items-center gap-2 text-[11px]'>
                    <button className='rounded border border-slate-300 bg-slate-50 px-2 py-1 text-slate-700'>
                      Group
                    </button>
                    <button className='rounded border border-slate-300 bg-slate-50 px-2 py-1 text-slate-700'>
                      Status
                    </button>
                    <button
                      className='text-slate-500 hover:text-slate-700'
                      onClick={() => setObjectTypeSearch('')}
                    >
                      Clear filters
                    </button>
                  </div>
                  <div>
                    <p className='mb-1 text-[11px] font-semibold text-slate-500'>
                      Recents
                    </p>
                    <div className='max-h-64 overflow-y-auto'>
                      {objectTypeOptions
                        .filter((o) =>
                          o
                            .toLowerCase()
                            .includes(objectTypeSearch.toLowerCase())
                        )
                        .map((option) => (
                          <button
                            key={option}
                            onClick={() => {
                              if (objectTypePickerSide === 'left') {
                                setLeftObjectType(option);
                              } else {
                                setRightObjectType(option);
                              }
                              setObjectTypePickerSide(null);
                            }}
                            className='flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-slate-50'
                          >
                            <span className='flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-[10px]'>
                              OT
                            </span>
                            <span>{option}</span>
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
