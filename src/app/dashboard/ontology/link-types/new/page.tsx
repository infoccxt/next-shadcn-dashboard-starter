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
              href='/dashboard/ontology'
              className='text-brand text-xs font-medium hover:underline'
            >
              ← Back to Ontology Manager
            </Link>
            <div className='border-border bg-muted text-2xs text-muted-foreground flex items-center gap-2 rounded border px-2 py-1'>
              <span>Status</span>
              <span className='bg-warning/10 text-warning rounded px-1.5 py-0.5 text-xs font-medium'>
                Experimental
              </span>
            </div>
          </div>
          <div className='text-muted-foreground flex items-center gap-3 text-xs'>
            <div className='flex items-center gap-1'>
              <span className='text-2xs text-muted-foreground'>ID</span>
              <span className='border-border bg-muted text-2xs text-foreground rounded border px-2 py-0.5'>
                (set on save)
              </span>
            </div>
            <div className='flex items-center gap-1'>
              <span className='text-2xs text-muted-foreground'>RID</span>
              <span className='border-border bg-muted text-2xs text-foreground rounded border px-2 py-0.5'>
                Set on save
              </span>
            </div>
            <button className='bg-brand hover:bg-primary/90 ml-4 rounded-md px-4 py-1.5 text-xs font-medium text-white shadow'>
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
            <span className='text-foreground text-sm font-semibold'>
              Discover
            </span>
          </div>

          <div className='text-foreground flex-1 text-xs'>
            <div className='space-y-2'>
              {[1, 2].map((idx) => (
                <div
                  key={idx}
                  className='border-border bg-muted flex items-center justify-between rounded border px-3 py-2'
                >
                  <div>
                    <p className='text-2xs text-foreground font-medium'>
                      No object type defined
                    </p>
                    <p className='text-2xs text-muted-foreground'>
                      No object selected
                    </p>
                  </div>
                  {idx === 2 && (
                    <span className='bg-warning/20 text-warning h-4 w-4 rounded-full text-center text-xs font-semibold'>
                      !
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className='mt-6 space-y-1 text-sm'>
              <button className='app-nav-item app-nav-item-active'>
                <span className='bg-muted h-4 w-4 rounded' />
                Overview
              </button>
              <button className='app-nav-item'>
                <span className='bg-muted h-4 w-4 rounded' />
                Security
              </button>
              <button className='app-nav-item'>
                <span className='bg-muted h-4 w-4 rounded' />
                Datasources
              </button>
              <button className='app-nav-item cursor-not-allowed opacity-50 hover:bg-transparent'>
                <span className='bg-muted h-4 w-4 rounded' />
                Usage
              </button>
            </div>
          </div>
        </aside>

        {/* 右侧主区域 */}
        <section className='min-w-0 space-y-4'>
          {/* 状态卡片 */}
          <section className='border-border bg-card space-y-3 rounded-xl border px-4 py-4 text-xs shadow-sm'>
            <p className='text-2xs text-muted-foreground font-semibold tracking-wide uppercase'>
              Status
            </p>
            <div className='space-y-2'>
              <div className='border-border bg-muted flex items-center justify-between rounded border px-3 py-2'>
                <span className='text-2xs text-foreground'>Status</span>
                <span className='bg-warning/10 text-warning rounded px-1.5 py-0.5 text-xs font-medium'>
                  Experimental
                </span>
              </div>
              <div className='text-2xs text-muted-foreground flex items-center gap-2'>
                <InformationCircleIcon className='text-muted-foreground h-4 w-4' />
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
              <div className='border-border bg-card space-y-3 rounded-xl border px-4 py-4 text-xs shadow-sm'>
                <div className='mb-1 flex items-center justify-between'>
                  <p className='text-2xs text-muted-foreground font-semibold'>
                    Source object type
                  </p>
                  <span className='bg-warning/10 text-warning rounded px-1.5 py-0.5 text-xs font-medium'>
                    Experimental
                  </span>
                </div>
                <div className='relative'>
                  <button
                    className='border-input bg-muted text-foreground flex w-full items-center justify-between rounded border px-3 py-2 text-left text-xs'
                    onClick={() =>
                      setObjectTypePickerSide(
                        objectTypePickerSide === 'left' ? null : 'left'
                      )
                    }
                  >
                    <span>{leftObjectType || 'Choose an object type'}</span>
                    <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                  </button>

                  {objectTypePickerSide === 'left' && (
                    <div className='border-border bg-card absolute left-0 z-20 mt-1 w-96 rounded-lg border text-xs shadow-2xl'>
                      <div className='border-border text-2xs text-foreground border-b px-3 py-2 font-medium'>
                        Choose an object type
                      </div>
                      <div className='text-foreground space-y-3 px-3 py-3 text-xs'>
                        <div className='relative'>
                          <MagnifyingGlassIcon className='text-muted-foreground pointer-events-none absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2' />
                          <input
                            value={objectTypeSearch}
                            onChange={(e) =>
                              setObjectTypeSearch(e.target.value)
                            }
                            placeholder='Search...'
                            className='border-input bg-card text-foreground focus:border-brand focus:ring-brand/30 w-full rounded-md border py-1.5 pr-3 pl-7 text-xs outline-none focus:ring-2'
                          />
                        </div>
                        <div className='text-2xs flex items-center gap-2'>
                          <button className='border-input bg-muted text-foreground rounded border px-2 py-1'>
                            Group
                          </button>
                          <button className='border-input bg-muted text-foreground rounded border px-2 py-1'>
                            Status
                          </button>
                          <button
                            className='text-muted-foreground hover:text-foreground'
                            onClick={() => setObjectTypeSearch('')}
                          >
                            Clear filters
                          </button>
                        </div>
                        <div>
                          <p className='text-2xs text-muted-foreground mb-1 font-semibold'>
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
                                  className='hover:bg-muted flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs'
                                >
                                  <span className='bg-muted flex h-5 w-5 items-center justify-center rounded text-xs'>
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
                  <p className='text-2xs text-muted-foreground font-semibold'>
                    Cardinality
                  </p>
                  <div className='flex items-center gap-4'>
                    <label className='text-2xs text-foreground flex items-center gap-1'>
                      <input
                        type='radio'
                        name='cardinality-left'
                        checked={leftCardinality === 'one'}
                        onChange={() => setLeftCardinality('one')}
                        className='h-3 w-3'
                      />
                      One
                    </label>
                    <label className='text-2xs text-foreground flex items-center gap-1'>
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
                  <p className='text-2xs text-muted-foreground font-semibold'>
                    Foreign key
                  </p>
                  <div className='relative'>
                    <button
                      className='border-input bg-card text-foreground flex w-full items-center justify-between rounded border px-3 py-2 text-left text-xs'
                      onClick={() => setForeignKeyPickerOpen((v) => !v)}
                    >
                      <span>{foreignKeyProperty || 'Choose a property'}</span>
                      <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                    </button>
                    {foreignKeyPickerOpen && (
                      <div className='border-border bg-card absolute left-0 z-20 mt-1 w-80 rounded-md border text-xs shadow-lg'>
                        <div className='border-border text-2xs text-foreground border-b px-3 py-2 font-medium'>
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
                              className='hover:bg-muted flex w-full items-center gap-2 rounded px-2 py-1.5 text-left'
                            >
                              <span className='bg-muted text-muted-foreground flex h-5 w-8 items-center justify-center rounded text-xs font-semibold'>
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
                    <span className='text-2xs text-muted-foreground font-semibold'>
                      Name
                    </span>
                    <input
                      value={linkName}
                      onChange={(e) => setLinkName(e.target.value)}
                      placeholder='Type here...'
                      className='border-input bg-card text-foreground w-full rounded border px-3 py-2 text-xs outline-none'
                    />
                  </label>
                  <label className='space-y-1'>
                    <span className='text-2xs text-muted-foreground font-semibold'>
                      Plural Name
                    </span>
                    <input
                      value={linkPluralName}
                      onChange={(e) => setLinkPluralName(e.target.value)}
                      placeholder='Type here...'
                      className='border-input bg-card text-foreground w-full rounded border px-3 py-2 text-xs outline-none'
                    />
                  </label>
                  <label className='space-y-1'>
                    <span className='text-2xs text-muted-foreground font-semibold'>
                      Visibility
                    </span>
                    <div className='relative'>
                      <button
                        className='border-input bg-card text-foreground flex w-full items-center justify-between rounded border px-3 py-2 text-left text-xs'
                        onClick={() => setLeftVisibilityOpen((v) => !v)}
                      >
                        <span>{linkVisibility}</span>
                        <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                      </button>
                      {leftVisibilityOpen && (
                        <div className='border-border bg-card absolute left-0 z-20 mt-1 w-40 rounded-md border text-xs shadow-lg'>
                          {visibilityOptions.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => {
                                setLinkVisibility(opt);
                                setLeftVisibilityOpen(false);
                              }}
                              className='hover:bg-muted flex w-full items-center px-3 py-1.5 text-left'
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </label>
                  <label className='space-y-1'>
                    <span className='text-2xs text-muted-foreground font-semibold'>
                      API name
                    </span>
                    <input
                      value={linkApiName}
                      onChange={(e) => setLinkApiName(e.target.value)}
                      placeholder='Type here...'
                      className='border-input bg-card text-foreground w-full rounded border px-3 py-2 text-xs outline-none'
                    />
                  </label>
                  <div className='space-y-1'>
                    <p className='text-2xs text-muted-foreground font-semibold'>
                      Type classes
                    </p>
                    <button className='border-input bg-card text-foreground flex w-full items-center justify-between rounded border px-3 py-2 text-left text-xs'>
                      <span className='text-brand'>+ Add new type class</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 右侧已选择对象类型卡片 */}
              <div className='border-border bg-card space-y-3 rounded-xl border px-4 py-4 text-xs shadow-sm'>
                <div className='mb-1 flex items-center justify-between'>
                  <p className='text-2xs text-muted-foreground font-semibold'>
                    Target object type
                  </p>
                  <span className='bg-warning/10 text-warning rounded px-1.5 py-0.5 text-xs font-medium'>
                    Experimental
                  </span>
                </div>

                <div className='relative'>
                  <button
                    className='border-input bg-muted text-foreground flex w-full items-center justify-between rounded border px-3 py-2 text-left text-xs'
                    onClick={() =>
                      setObjectTypePickerSide(
                        objectTypePickerSide === 'right' ? null : 'right'
                      )
                    }
                  >
                    <span>{rightObjectType || 'Choose an object type'}</span>
                    <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                  </button>

                  {objectTypePickerSide === 'right' && (
                    <div className='border-border bg-card absolute left-0 z-20 mt-1 w-96 rounded-lg border text-xs shadow-2xl'>
                      <div className='border-border text-2xs text-foreground border-b px-3 py-2 font-medium'>
                        Choose an object type
                      </div>
                      <div className='text-foreground space-y-3 px-3 py-3 text-xs'>
                        <div className='relative'>
                          <MagnifyingGlassIcon className='text-muted-foreground pointer-events-none absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2' />
                          <input
                            value={objectTypeSearch}
                            onChange={(e) =>
                              setObjectTypeSearch(e.target.value)
                            }
                            placeholder='Search...'
                            className='border-input bg-card text-foreground focus:border-brand focus:ring-brand/30 w-full rounded-md border py-1.5 pr-3 pl-7 text-xs outline-none focus:ring-2'
                          />
                        </div>
                        <div className='text-2xs flex items-center gap-2'>
                          <button className='border-input bg-muted text-foreground rounded border px-2 py-1'>
                            Group
                          </button>
                          <button className='border-input bg-muted text-foreground rounded border px-2 py-1'>
                            Status
                          </button>
                          <button
                            className='text-muted-foreground hover:text-foreground'
                            onClick={() => setObjectTypeSearch('')}
                          >
                            Clear filters
                          </button>
                        </div>
                        <div>
                          <p className='text-2xs text-muted-foreground mb-1 font-semibold'>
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
                                  className='hover:bg-muted flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs'
                                >
                                  <span className='bg-muted flex h-5 w-5 items-center justify-center rounded text-xs'>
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
                  <p className='text-2xs text-muted-foreground font-semibold'>
                    Cardinality
                  </p>
                  <div className='flex items-center gap-4'>
                    <label className='text-2xs text-foreground flex items-center gap-1'>
                      <input
                        type='radio'
                        name='cardinality-right'
                        checked={rightCardinality === 'one'}
                        onChange={() => setRightCardinality('one')}
                        className='h-3 w-3'
                      />
                      One
                    </label>
                    <label className='text-2xs text-foreground flex items-center gap-1'>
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
                  <p className='text-2xs text-muted-foreground font-semibold'>
                    Primary key
                  </p>
                  <div className='relative'>
                    <button
                      className='border-border bg-muted text-2xs text-foreground flex w-full items-center justify-between rounded border px-3 py-2 text-left'
                      onClick={() => setPrimaryKeyPickerOpen((v) => !v)}
                    >
                      <span className='bg-muted text-muted-foreground inline-flex h-5 w-8 items-center justify-center rounded text-xs font-semibold'>
                        STR
                      </span>
                      <span className='flex-1 px-2 text-left'>
                        {primaryKeyProperty || 'Choose primary key'}
                      </span>
                      <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                    </button>
                    {primaryKeyPickerOpen && (
                      <div className='border-border bg-card absolute left-0 z-20 mt-1 w-80 rounded-md border text-xs shadow-lg'>
                        <div className='border-border text-2xs text-foreground border-b px-3 py-2 font-medium'>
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
                              className='hover:bg-muted flex w-full items-center gap-2 rounded px-2 py-1.5 text-left'
                            >
                              <span className='bg-muted text-muted-foreground flex h-5 w-8 items-center justify-center rounded text-xs font-semibold'>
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
                    <span className='text-2xs text-muted-foreground font-semibold'>
                      Name
                    </span>
                    <input
                      placeholder='Type here...'
                      className='border-input bg-card text-foreground w-full rounded border px-3 py-2 text-xs outline-none'
                    />
                  </label>
                  <label className='space-y-1'>
                    <span className='text-2xs text-muted-foreground font-semibold'>
                      Visibility
                    </span>
                    <div className='relative'>
                      <button
                        className='border-input bg-card text-foreground flex w-full items-center justify-between rounded border px-3 py-2 text-left text-xs'
                        onClick={() => setRightVisibilityOpen((v) => !v)}
                      >
                        <span>{targetVisibility}</span>
                        <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                      </button>
                      {rightVisibilityOpen && (
                        <div className='border-border bg-card absolute left-0 z-20 mt-1 w-40 rounded-md border text-xs shadow-lg'>
                          {visibilityOptions.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => {
                                setTargetVisibility(opt);
                                setRightVisibilityOpen(false);
                              }}
                              className='hover:bg-muted flex w-full items-center px-3 py-1.5 text-left'
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </label>
                  <label className='space-y-1'>
                    <span className='text-2xs text-muted-foreground font-semibold'>
                      API name
                    </span>
                    <input
                      placeholder='Type here...'
                      className='border-input bg-card text-foreground w-full rounded border px-3 py-2 text-xs outline-none'
                    />
                  </label>
                  <div className='space-y-1'>
                    <p className='text-2xs text-muted-foreground font-semibold'>
                      Type classes
                    </p>
                    <button className='border-input bg-card text-foreground flex w-full items-center justify-between rounded border px-3 py-2 text-left text-xs'>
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
                className='bg-background/80 fixed inset-0 z-40'
                onClick={() => setObjectTypePickerSide(null)}
              />
              <div className='border-border bg-card fixed top-32 left-1/2 z-50 w-[32rem] -translate-x-1/2 rounded-lg border shadow-2xl'>
                <div className='border-border text-foreground border-b px-4 py-2 text-xs font-medium'>
                  Choose an object type
                </div>
                <div className='text-foreground space-y-3 px-4 py-3 text-xs'>
                  <div className='relative'>
                    <MagnifyingGlassIcon className='text-muted-foreground pointer-events-none absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2' />
                    <input
                      value={objectTypeSearch}
                      onChange={(e) => setObjectTypeSearch(e.target.value)}
                      placeholder='Search...'
                      className='border-input bg-card text-foreground focus:border-brand focus:ring-brand/30 w-full rounded-md border py-1.5 pr-3 pl-7 text-xs outline-none focus:ring-2'
                    />
                  </div>
                  <div className='text-2xs flex items-center gap-2'>
                    <button className='border-input bg-muted text-foreground rounded border px-2 py-1'>
                      Group
                    </button>
                    <button className='border-input bg-muted text-foreground rounded border px-2 py-1'>
                      Status
                    </button>
                    <button
                      className='text-muted-foreground hover:text-foreground'
                      onClick={() => setObjectTypeSearch('')}
                    >
                      Clear filters
                    </button>
                  </div>
                  <div>
                    <p className='text-2xs text-muted-foreground mb-1 font-semibold'>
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
                            className='hover:bg-muted flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs'
                          >
                            <span className='bg-muted flex h-5 w-5 items-center justify-center rounded text-xs'>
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
