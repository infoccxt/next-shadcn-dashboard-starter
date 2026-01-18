'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import {
  MagnifyingGlassIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';

type Column = {
  name: string;
  type: string;
  sampleData: string[];
};

const mockColumns: Column[] = [
  {
    name: '08272007',
    type: 'String',
    sampleData: [
      '10//17//2008',
      '08//27//2005',
      '06//12//2008',
      '01//18//2005',
      '10//26//2006'
    ]
  },
  {
    name: 'Prius-9a6b07f9',
    type: 'String',
    sampleData: [
      'Camry-a89f7e0a',
      'Corvette-74d6673a',
      'Mustang-c76d8f9c',
      'Soul-bdf1760b',
      'Soul-17f29fae'
    ]
  },
  {
    name: 'TOYOTA',
    type: 'String',
    sampleData: [
      'TOYOTA',
      'CHEVROLET',
      'FORD',
      'AUDI',
      'HONDA',
      'KIA',
      'SUBARU',
      'JEEP',
      'VOLVO'
    ]
  },
  {
    name: 'Matthew',
    type: 'String',
    sampleData: ['Michael', 'Lawrence', 'Cathy', 'Christopher', 'Alexandra']
  },
  {
    name: 'Wagner',
    type: 'String',
    sampleData: ['Leach', 'Tapia', 'Miller', 'Olsen', 'Allen']
  },
  {
    name: '4-00791W',
    type: 'String',
    sampleData: ['9453', '973-OSA', 'MCT 981', '02JL3', 'BOB 907']
  }
];

const mockRows = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  col1: mockColumns[0].sampleData[i % mockColumns[0].sampleData.length],
  col2: mockColumns[1].sampleData[i % mockColumns[1].sampleData.length],
  col3: mockColumns[2].sampleData[i % mockColumns[2].sampleData.length],
  col4: mockColumns[3].sampleData[i % mockColumns[3].sampleData.length],
  col5: mockColumns[4].sampleData[i % mockColumns[4].sampleData.length],
  col6: mockColumns[5].sampleData[i % mockColumns[5].sampleData.length]
}));

export default function DatasetDetailPage({
  params
}: {
  params: Promise<{ id: string; datasetId: string }>;
}) {
  const { id, datasetId } = use(params);
  const [activeTab, setActiveTab] = useState<'about' | 'columns'>('about');
  const [searchColumns, setSearchColumns] = useState('');

  const datasetName = 'Car_info_raw (2)';

  const filteredColumns = mockColumns.filter((col) =>
    col.name.toLowerCase().includes(searchColumns.toLowerCase())
  );

  return (
    <div className='grid gap-4 lg:grid-cols-[340px_minmax(0,_1fr)]'>
      {/* 左侧元数据面板 */}
      <aside className='app-panel flex flex-col gap-4 p-3 lg:sticky lg:top-6 lg:self-start'>
        <div>
          <h2 className='text-sm font-semibold text-slate-900'>
            {datasetName}
          </h2>
          <button className='mt-2 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
            Report issue
          </button>
        </div>

        <div className='flex border-b border-slate-200'>
          <button
            onClick={() => setActiveTab('about')}
            className={`px-3 py-2 text-xs font-medium transition-colors ${
              activeTab === 'about'
                ? 'border-brand text-brand border-b-2'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            About
          </button>
          <button
            onClick={() => setActiveTab('columns')}
            className={`px-3 py-2 text-xs font-medium transition-colors ${
              activeTab === 'columns'
                ? 'border-brand text-brand border-b-2'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Columns
          </button>
        </div>

        {activeTab === 'about' && (
          <div className='space-y-4'>
            <div>
              <label className='block text-xs font-medium text-slate-700'>
                Description
              </label>
              <input
                type='text'
                placeholder='Enter description...'
                className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2'
              />
            </div>

            <div>
              <p className='text-xs text-slate-600'>
                Updated 5 minutes ago by Gena Coblentz
              </p>
              <p className='mt-1 text-xs text-slate-600'>
                Created 5 minutes ago by Gena Coblentz
              </p>
            </div>

            <div>
              <p className='mb-2 text-xs font-semibold text-slate-700'>
                Location
              </p>
              <p className='text-xs text-slate-600'>
                /Ontologize Public-33fd9b/[Gena] Applied Notional Project/Data |
                Copy
              </p>
            </div>

            <div>
              <p className='mb-2 text-xs font-semibold text-slate-700'>Type</p>
              <p className='text-xs text-slate-600'>Raw dataset</p>
            </div>

            <div>
              <p className='mb-2 text-xs font-semibold text-slate-700'>Size</p>
              <p className='text-xs text-slate-600'>
                6 columns • 1 file • 29.3KB
              </p>
              <button className='text-brand mt-1 text-xs hover:underline'>
                Calculate row count
              </button>
            </div>

            <div>
              <p className='mb-2 text-xs font-semibold text-slate-700'>RID</p>
              <div className='flex items-center gap-2'>
                <code className='rounded bg-slate-100 px-2 py-1 text-[10px] text-slate-700'>
                  416-c2e0-49b2-88a4-5dc37ff6490c
                </code>
                <button className='text-xs text-slate-500 hover:text-slate-700'>
                  Copy
                </button>
              </div>
            </div>

            <div>
              <p className='mb-2 text-xs font-semibold text-slate-700'>
                Updated via
              </p>
              <p className='text-xs text-slate-600'>
                File imports • Import •{' '}
                <Link
                  href={`/app/projects/${id}/datasets/${datasetId}/schema`}
                  className='text-brand hover:underline'
                >
                  Edit Schema
                </Link>
              </p>
            </div>

            <div>
              <button className='text-brand text-xs hover:underline'>
                Show more
              </button>
            </div>

            <div>
              <p className='mb-2 text-xs font-semibold text-slate-700'>Tags</p>
              <button className='text-brand text-xs hover:underline'>
                Add tags
              </button>
            </div>

            <div>
              <p className='mb-2 text-xs font-semibold text-slate-700'>
                Health Checks
              </p>
              <p className='text-xs text-slate-600'>No checks</p>
              <button className='text-brand mt-1 text-xs hover:underline'>
                View details
              </button>
            </div>

            <div>
              <p className='mb-2 text-xs font-semibold text-slate-700'>
                Custom metadata
              </p>
              <button className='text-brand text-xs hover:underline'>
                Add custom metadata
              </button>
            </div>
          </div>
        )}

        {activeTab === 'columns' && (
          <div className='space-y-4'>
            <div>
              <div className='relative'>
                <MagnifyingGlassIcon className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400' />
                <input
                  type='text'
                  value={searchColumns}
                  onChange={(e) => setSearchColumns(e.target.value)}
                  placeholder='Search columns...'
                  className='focus:border-brand focus:ring-brand/30 w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 outline-none focus:ring-2'
                />
              </div>
            </div>

            <div className='space-y-2'>
              {filteredColumns.map((column, index) => (
                <div
                  key={index}
                  className='rounded-lg border border-slate-200 bg-white p-3'
                >
                  <div className='flex items-center justify-between'>
                    <div>
                      <p className='text-xs font-medium text-slate-900'>
                        {column.name}
                      </p>
                      <p className='mt-1 text-[10px] text-slate-500'>
                        {column.type}
                      </p>
                    </div>
                  </div>
                  {column.sampleData.length > 0 && (
                    <div className='mt-2 space-y-1'>
                      <p className='text-[10px] font-medium text-slate-600'>
                        Sample data:
                      </p>
                      <div className='space-y-0.5'>
                        {column.sampleData.slice(0, 3).map((sample, idx) => (
                          <p
                            key={idx}
                            className='truncate text-[10px] text-slate-600'
                          >
                            {sample}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className='mt-auto pt-4'>
          <div className='h-px bg-slate-200' />
          <p className='mt-4 text-xs font-medium text-slate-600'>
            SQL preview Beta
          </p>
        </div>
      </aside>

      {/* 主数据表格区域 */}
      <main className='flex min-w-0 flex-col'>
        <div className='border-b border-slate-200 bg-white px-6 py-4'>
          <div className='flex items-center justify-between'>
            <h1 className='text-lg font-semibold text-slate-900'>
              {datasetName}
            </h1>
            <div className='flex items-center gap-2'>
              <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                SQL preview
              </button>
              <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                Analyze in Contour
              </button>
              <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                Explore pipeline
              </button>
              <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                All actions
                <ChevronDownIcon className='ml-1 inline h-3 w-3' />
              </button>
            </div>
          </div>

          <div className='mt-4 flex items-center gap-4'>
            <div className='flex items-center gap-2 text-sm text-slate-600'>
              <span>Showing 300 rows</span>
              <span>•</span>
              <span>6 columns</span>
            </div>
            <div className='flex-1'>
              <div className='relative max-w-md'>
                <MagnifyingGlassIcon className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400' />
                <input
                  type='text'
                  placeholder='Search columns...'
                  className='focus:border-brand focus:ring-brand/30 w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-9 text-xs text-slate-900 outline-none focus:ring-2'
                />
              </div>
            </div>
          </div>
        </div>

        <div className='flex-1 overflow-auto bg-white'>
          <div className='overflow-x-auto'>
            <table className='min-w-full text-left text-xs text-slate-700'>
              <thead className='sticky top-0 z-10 bg-slate-50'>
                <tr>
                  <th className='px-4 py-2 font-semibold text-slate-500'>#</th>
                  {mockColumns.map((col, idx) => (
                    <th
                      key={idx}
                      className='px-4 py-2 font-semibold text-slate-500'
                    >
                      {col.name}
                      <span className='ml-2 text-[10px] font-normal text-slate-400'>
                        ({col.type})
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockRows.map((row) => (
                  <tr
                    key={row.id}
                    className='border-t border-slate-200 hover:bg-slate-50'
                  >
                    <td className='px-4 py-2 text-slate-600'>{row.id}</td>
                    <td className='px-4 py-2'>{row.col1}</td>
                    <td className='px-4 py-2'>{row.col2}</td>
                    <td className='px-4 py-2'>{row.col3}</td>
                    <td className='px-4 py-2'>{row.col4}</td>
                    <td className='px-4 py-2'>{row.col5}</td>
                    <td className='px-4 py-2'>{row.col6}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className='border-t border-slate-200 bg-white px-6 py-3'>
          <div className='flex items-center justify-between'>
            <button className='text-xs text-slate-600 hover:text-slate-900'>
              Calculate row count
            </button>
            <div className='flex items-center gap-2 text-xs text-slate-600'>
              <span>Showing rows 1-50</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
