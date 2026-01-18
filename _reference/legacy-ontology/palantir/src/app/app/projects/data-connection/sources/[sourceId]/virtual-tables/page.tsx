'use client';

import { useState } from 'react';
import {
  CreateVirtualTableModal,
  type VirtualTableConfig
} from '@/components/data-connection/CreateVirtualTableModal';

type VirtualTable = {
  id: string;
  name: string;
  sourceSchema: string;
  sourceTable: string;
  primaryKey: string;
  columnCount: number;
  status: 'active' | 'warning';
  updatedAt: string;
};

export default function DataConnectionSourceVirtualTablesPage() {
  const [virtualTables, setVirtualTables] = useState<VirtualTable[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const handleCreate = (config: VirtualTableConfig) => {
    const newTable: VirtualTable = {
      id: `vt-${Date.now()}`,
      name: config.name,
      sourceSchema: config.sourceSchema,
      sourceTable: config.sourceTable,
      primaryKey: config.primaryKey,
      columnCount: config.columns.length,
      status: 'active',
      updatedAt: 'Just now'
    };
    setVirtualTables([...virtualTables, newTable]);
  };

  const handleDelete = (id: string) => {
    setVirtualTables(virtualTables.filter((vt) => vt.id !== id));
  };

  return (
    <>
      <div className='mx-auto max-w-3xl space-y-4 py-8'>
        <div className='rounded-lg border border-slate-200 bg-slate-50 p-4'>
          <div className='text-xs text-slate-700'>
            To use virtual tables in code repositories you must enable code
            imports and exports in connection settings and then import the
            source into your code repository.
          </div>
        </div>

        <div className='rounded-lg border border-slate-200 bg-white p-4'>
          <div className='flex items-center justify-between'>
            <div>
              <div className='text-sm font-semibold text-slate-900'>
                Auto-register tables
              </div>
              <div className='mt-1 text-xs text-slate-600'>
                Auto-registration of tables is not available. No catalog is
                configured in Connection settings.
              </div>
            </div>
            <button className='rounded border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
              Enable
            </button>
          </div>
        </div>

        <div className='rounded-lg border border-slate-200 bg-white p-4'>
          <div className='flex items-center justify-between'>
            <div>
              <div className='text-sm font-semibold text-slate-900'>
                Virtual tables
              </div>
              <div className='mt-1 text-xs text-slate-600'>
                Virtual tables allow you to query tables without ingesting them.
              </div>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className='text-brand text-xs font-medium hover:underline'
            >
              + Create virtual table
            </button>
          </div>

          {virtualTables.length === 0 ? (
            <div className='mt-8 text-center text-xs text-slate-600'>
              <div className='mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-500'>
                ▦
              </div>
              <div>No virtual tables found on this source</div>
              <div>
                <button
                  onClick={() => setModalOpen(true)}
                  className='bg-brand mt-3 rounded px-3 py-2 text-xs font-semibold text-white hover:bg-blue-600'
                >
                  Create virtual table
                </button>
              </div>
            </div>
          ) : (
            <div className='mt-6 overflow-hidden rounded-lg border border-slate-200'>
              <table className='min-w-full text-left text-xs'>
                <thead className='bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                  <tr>
                    <th className='px-3 py-2'>Name</th>
                    <th className='px-3 py-2'>Source Table</th>
                    <th className='px-3 py-2'>Primary Key</th>
                    <th className='px-3 py-2'>Columns</th>
                    <th className='px-3 py-2'>Status</th>
                    <th className='px-3 py-2 text-right'>Actions</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-slate-200'>
                  {virtualTables.map((vt) => (
                    <tr key={vt.id} className='hover:bg-slate-50'>
                      <td className='px-3 py-2'>
                        <div className='flex items-center gap-1.5'>
                          <span className='text-slate-400'>▦</span>
                          <span className='font-semibold text-slate-900'>
                            {vt.name}
                          </span>
                        </div>
                      </td>
                      <td className='px-3 py-2 text-slate-700'>
                        {vt.sourceSchema}.{vt.sourceTable}
                      </td>
                      <td className='px-3 py-2 text-slate-700'>
                        {vt.primaryKey}
                      </td>
                      <td className='px-3 py-2 text-slate-700'>
                        {vt.columnCount} columns
                      </td>
                      <td className='px-3 py-2'>
                        <span
                          className={`rounded px-2 py-1 text-[11px] font-semibold ${
                            vt.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {vt.status === 'active'
                            ? '🟢 Ready'
                            : '🔴 Schema Mismatch'}
                        </span>
                      </td>
                      <td className='px-3 py-2'>
                        <div className='flex items-center justify-end gap-2'>
                          <button className='text-brand text-xs font-medium hover:underline'>
                            Preview
                          </button>
                          <span className='text-slate-300'>•</span>
                          <button className='text-brand text-xs font-medium hover:underline'>
                            Edit
                          </button>
                          <span className='text-slate-300'>•</span>
                          <button
                            onClick={() => handleDelete(vt.id)}
                            className='text-xs font-medium text-rose-600 hover:underline'
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <CreateVirtualTableModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreate}
      />
    </>
  );
}
