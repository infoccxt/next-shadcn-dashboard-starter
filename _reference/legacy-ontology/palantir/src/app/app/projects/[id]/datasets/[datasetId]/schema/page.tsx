'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

type ColumnSchema = {
  name: string;
  type: string;
  sampleValue: string;
};

const mockSchema: ColumnSchema[] = [
  {
    name: 'manufactured_date',
    type: 'String',
    sampleValue: '01/18/2005'
  },
  {
    name: 'name',
    type: 'String',
    sampleValue: 'Soul-bdf1760b'
  },
  {
    name: 'manufacturer',
    type: 'String',
    sampleValue: 'KIA'
  },
  {
    name: 'owner_first_name',
    type: 'String',
    sampleValue: 'Alexandra'
  },
  {
    name: 'owner_last_name',
    type: 'String',
    sampleValue: 'Olsen'
  },
  {
    name: 'license',
    type: 'String',
    sampleValue: '02JL3'
  }
];

const mockDataRows = [
  ['01/18/2005', 'Soul-bdf1760b', 'KIA', 'Alexandra', 'Olsen', '02JL3'],
  ['10/26/2006', 'Soul-17f29fae', 'KIA', 'Angela', 'Allen', 'BOB 907'],
  ['06/12/2008', 'Corolla-f4100076', 'TOYOTA', 'Linda', 'Cunningham', 'SCR 895']
];

export default function EditSchemaPage({
  params
}: {
  params: Promise<{ id: string; datasetId: string }>;
}) {
  const { id, datasetId } = use(params);
  const [schema, setSchema] = useState<ColumnSchema[]>(mockSchema);
  const [headerRow, setHeaderRow] = useState('Row 1');

  const handleColumnNameChange = (index: number, newName: string) => {
    const updated = [...schema];
    updated[index].name = newName;
    setSchema(updated);
  };

  return (
    <div className='grid gap-4 lg:grid-cols-[340px_minmax(0,_1fr)]'>
      {/* 左侧配置面板 */}
      <aside className='app-panel flex flex-col gap-4 p-3 lg:sticky lg:top-6 lg:self-start'>
        <div className='space-y-6'>
          <div>
            <h3 className='mb-2 text-sm font-semibold text-slate-900'>
              Column headers
            </h3>
            <p className='mb-2 text-xs text-slate-600'>
              Select the row to use as your header.
            </p>
            <select
              value={headerRow}
              onChange={(e) => setHeaderRow(e.target.value)}
              className='focus:border-brand focus:ring-brand/30 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2'
            >
              <option value='Row 1'>Row 1</option>
              <option value='Row 2'>Row 2</option>
              <option value='Row 3'>Row 3</option>
            </select>
            <p className='mt-2 text-xs text-slate-500'>
              Row 1 will be ignored in your dataset.
            </p>
            {headerRow === 'Row 1' && (
              <div className='mt-2 rounded-lg bg-slate-50 p-2'>
                <p className='text-[10px] font-medium text-slate-700'>HEADER</p>
                <p className='mt-1 text-xs text-slate-900'>
                  {schema[0]?.name || 'manufactured_date'}
                </p>
              </div>
            )}
          </div>

          <div>
            <h3 className='mb-2 text-sm font-semibold text-slate-900'>
              Common fixes
            </h3>
            <div className='space-y-2'>
              <button className='flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50'>
                <span className='text-sm'>A</span>
                <span>Set all columns to ‘string’</span>
              </button>
              <button className='flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50'>
                <span className='text-sm'>123</span>
                <span>Set all numeric columns to ‘double’</span>
              </button>
              <button className='flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs text-slate-600 hover:bg-slate-50'>
                <svg
                  className='h-4 w-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
                  />
                </svg>
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div>
            <details className='group'>
              <summary className='cursor-pointer text-sm font-semibold text-slate-900'>
                Parsing options
              </summary>
              <div className='mt-2 text-xs text-slate-600'>
                Advanced parsing options will appear here
              </div>
            </details>
          </div>

          <div>
            <details className='group'>
              <summary className='cursor-pointer text-sm font-semibold text-slate-900'>
                Additional columns
              </summary>
              <div className='mt-2 text-xs text-slate-600'>
                Additional columns options will appear here
              </div>
            </details>
          </div>
        </div>
      </aside>

      {/* 主内容区域 */}
      <main className='flex min-w-0 flex-col'>
        <div className='border-b border-slate-200 bg-white px-6 py-4'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <Link
                href={`/app/projects/${id}/datasets/${datasetId}`}
                className='rounded p-1 hover:bg-slate-100'
              >
                <ArrowLeftIcon className='h-5 w-5 text-slate-600' />
              </Link>
              <h1 className='text-lg font-semibold text-slate-900'>
                Edit schema
              </h1>
            </div>
            <div className='flex items-center gap-2'>
              <Link
                href={`/app/projects/${id}/datasets/${datasetId}`}
                className='rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
              >
                Cancel
              </Link>
              <button className='flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-green-700'>
                <CheckCircleIcon className='h-4 w-4' />
                Save and validate
              </button>
            </div>
          </div>
        </div>

        <div className='flex-1 overflow-auto px-6 py-6'>
          <div className='mx-auto max-w-5xl'>
            <div className='mb-6 rounded-xl border border-slate-200 bg-white p-6'>
              <p className='text-sm text-slate-700'>
                We’ve done our best to guess the structure of your data on the
                sample below. Check that the headers and column types appear
                correct. If everything looks right, there is no need to edit the
                options here.
              </p>
            </div>

            {/* Schema 编辑区域 */}
            <div className='rounded-xl border border-slate-200 bg-white'>
              <div className='border-b border-slate-200 bg-slate-50 px-4 py-3'>
                <div className='grid grid-cols-6 gap-4'>
                  {schema.map((col, idx) => (
                    <div key={idx}>
                      <input
                        type='text'
                        value={col.type}
                        readOnly
                        className='w-full rounded border border-slate-300 bg-white px-2 py-1 text-[10px] text-slate-600'
                      />
                      <input
                        type='text'
                        value={col.name}
                        onChange={(e) =>
                          handleColumnNameChange(idx, e.target.value)
                        }
                        className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-900 outline-none focus:ring-2'
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 数据预览表格 */}
              <div className='overflow-x-auto'>
                <table className='min-w-full text-left text-xs text-slate-700'>
                  <thead className='bg-slate-50'>
                    <tr>
                      {schema.map((col, idx) => (
                        <th
                          key={idx}
                          className='border-r border-slate-200 px-4 py-2 font-semibold text-slate-900 last:border-r-0'
                        >
                          {col.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {mockDataRows.map((row, rowIdx) => (
                      <tr
                        key={rowIdx}
                        className='border-t border-slate-200 hover:bg-slate-50'
                      >
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className='border-r border-slate-200 px-4 py-2 last:border-r-0'
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
