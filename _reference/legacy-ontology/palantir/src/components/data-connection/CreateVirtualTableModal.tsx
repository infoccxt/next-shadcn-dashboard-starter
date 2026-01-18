'use client';

import { useState, useEffect } from 'react';
import { XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import {
  FolderPickerModal,
  type FolderPickerResult
} from '../ontology-manager/FolderPickerModal';

// Mock data
const MOCK_SCHEMAS = [
  'public',
  'sales',
  'hr',
  'analytics',
  'information_schema'
];

const MOCK_TABLES: Record<
  string,
  Array<{ name: string; columns: string[] }>
> = {
  public: [
    {
      name: 'users',
      columns: ['id', 'username', 'email', 'created_at', 'updated_at']
    },
    {
      name: 'transactions',
      columns: ['trx_id', 'user_id', 'amount', 'date', 'status']
    },
    {
      name: 'logs',
      columns: ['log_id', 'user_id', 'action', 'timestamp', 'ip_address']
    }
  ],
  sales: [
    {
      name: 'orders',
      columns: ['order_id', 'customer_id', 'total', 'order_date', 'status']
    },
    {
      name: 'customers',
      columns: ['customer_id', 'name', 'email', 'phone', 'address']
    }
  ],
  hr: [
    {
      name: 'employees',
      columns: ['id', 'name', 'email', 'salary', 'department_id']
    },
    { name: 'departments', columns: ['id', 'name', 'manager_id', 'budget'] }
  ],
  analytics: [
    {
      name: 'events',
      columns: ['event_id', 'user_id', 'event_type', 'timestamp', 'properties']
    }
  ],
  information_schema: [
    { name: 'tables', columns: ['table_name', 'table_schema', 'table_type'] }
  ]
};

export type VirtualTableConfig = {
  name: string;
  sourceSchema: string;
  sourceTable: string;
  primaryKey: string;
  columns: string[];
  saveLocation: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onCreate: (config: VirtualTableConfig) => void;
};

export function CreateVirtualTableModal({ open, onClose, onCreate }: Props) {
  const [selectedSchema, setSelectedSchema] = useState<string>('');
  const [selectedTable, setSelectedTable] = useState<string>('');
  const [tableName, setTableName] = useState<string>('');
  const [selectedPrimaryKey, setSelectedPrimaryKey] = useState<string>('');
  const [selectedColumns, setSelectedColumns] = useState<Set<string>>(
    new Set()
  );
  const [saveLocation, setSaveLocation] = useState<string>('');
  const [folderPickerOpen, setFolderPickerOpen] = useState(false);
  const [primaryKeyWarning, setPrimaryKeyWarning] = useState(false);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!open) {
      setSelectedSchema('');
      setSelectedTable('');
      setTableName('');
      setSelectedPrimaryKey('');
      setSelectedColumns(new Set());
      setSaveLocation('');
      setPrimaryKeyWarning(false);
    }
  }, [open]);

  // Update table name when table is selected
  useEffect(() => {
    if (selectedTable && selectedSchema) {
      setTableName(`vt_${selectedTable}`);
    }
  }, [selectedTable, selectedSchema]);

  // Reset dependent fields when schema changes
  useEffect(() => {
    if (selectedSchema) {
      setSelectedTable('');
      setSelectedPrimaryKey('');
      setSelectedColumns(new Set());
    }
  }, [selectedSchema]);

  // Reset dependent fields when table changes
  useEffect(() => {
    if (selectedTable && selectedSchema) {
      const table = MOCK_TABLES[selectedSchema]?.find(
        (t) => t.name === selectedTable
      );
      if (table) {
        // Auto-select all columns
        setSelectedColumns(new Set(table.columns));
        setSelectedPrimaryKey('');
        setPrimaryKeyWarning(false);
      }
    }
  }, [selectedTable, selectedSchema]);

  const availableTables = selectedSchema
    ? MOCK_TABLES[selectedSchema] || []
    : [];
  const selectedTableData = availableTables.find(
    (t) => t.name === selectedTable
  );
  const availableColumns = selectedTableData?.columns || [];

  const handleSchemaChange = (schema: string) => {
    setSelectedSchema(schema);
  };

  const handleTableChange = (table: string) => {
    setSelectedTable(table);
  };

  const handleColumnToggle = (column: string) => {
    const newSet = new Set(selectedColumns);
    if (newSet.has(column)) {
      newSet.delete(column);
      // If removing the primary key column, clear it
      if (selectedPrimaryKey === column) {
        setSelectedPrimaryKey('');
      }
    } else {
      newSet.add(column);
    }
    setSelectedColumns(newSet);
  };

  const handlePrimaryKeyChange = (column: string) => {
    setSelectedPrimaryKey(column);
    // Ensure primary key column is always selected
    if (column) {
      const newSet = new Set(selectedColumns);
      newSet.add(column);
      setSelectedColumns(newSet);
    }
    // Simple validation: warn if it's a common non-unique column
    const warningColumns = ['name', 'email', 'status', 'type'];
    setPrimaryKeyWarning(warningColumns.includes(column.toLowerCase()));
  };

  const handleSelectFolder = (folder: FolderPickerResult) => {
    setSaveLocation(folder);
    setFolderPickerOpen(false);
  };

  const canCreate =
    selectedSchema &&
    selectedTable &&
    tableName.trim() &&
    selectedPrimaryKey &&
    selectedColumns.size > 0 &&
    saveLocation;

  const handleCreate = () => {
    if (!canCreate || !selectedTableData) return;

    onCreate({
      name: tableName.trim(),
      sourceSchema: selectedSchema,
      sourceTable: selectedTable,
      primaryKey: selectedPrimaryKey,
      columns: Array.from(selectedColumns),
      saveLocation
    });

    onClose();
  };

  if (!open) return null;

  return (
    <>
      <div className='fixed inset-0 z-[60] flex items-center justify-center px-4'>
        <div className='absolute inset-0 bg-slate-900/40' onClick={onClose} />
        <div className='relative z-10 flex max-h-[calc(100vh-80px)] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl'>
          {/* Header */}
          <header className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
            <h2 className='text-base font-semibold text-slate-900'>
              Create virtual table
            </h2>
            <button
              type='button'
              onClick={onClose}
              className='rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-600'
              aria-label='Close'
            >
              <XMarkIcon className='h-5 w-5' />
            </button>
          </header>

          {/* Content */}
          <div className='flex-1 overflow-y-auto px-6 py-5'>
            <div className='grid grid-cols-[1fr,1fr] gap-6'>
              {/* Left Column: Source Selection */}
              <div className='space-y-4'>
                <div>
                  <h3 className='text-xs font-semibold tracking-wide text-slate-500 uppercase'>
                    Source Selection
                  </h3>
                </div>

                {/* Schema */}
                <div>
                  <label className='mb-1.5 block text-xs font-semibold text-slate-700'>
                    Schema
                  </label>
                  <div className='relative'>
                    <select
                      value={selectedSchema}
                      onChange={(e) => handleSchemaChange(e.target.value)}
                      className='focus:border-brand focus:ring-brand/30 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1'
                    >
                      <option value=''>Select schema</option>
                      {MOCK_SCHEMAS.map((schema) => (
                        <option key={schema} value={schema}>
                          {schema}
                        </option>
                      ))}
                    </select>
                    <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                      <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                    </div>
                  </div>
                </div>

                {/* Table */}
                <div>
                  <label className='mb-1.5 block text-xs font-semibold text-slate-700'>
                    Table
                  </label>
                  <div className='relative'>
                    <select
                      value={selectedTable}
                      onChange={(e) => handleTableChange(e.target.value)}
                      disabled={!selectedSchema}
                      className='focus:border-brand focus:ring-brand/30 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400'
                    >
                      <option value=''>Select table</option>
                      {availableTables.map((table) => (
                        <option key={table.name} value={table.name}>
                          {table.name}
                        </option>
                      ))}
                    </select>
                    <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                      <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Configuration */}
              <div className='space-y-4'>
                <div>
                  <h3 className='text-xs font-semibold tracking-wide text-slate-500 uppercase'>
                    General Information
                  </h3>
                </div>

                {/* Virtual Table Name */}
                <div>
                  <label className='mb-1.5 block text-xs font-semibold text-slate-700'>
                    Virtual table name
                  </label>
                  <input
                    type='text'
                    value={tableName}
                    onChange={(e) => setTableName(e.target.value)}
                    placeholder='vt_users'
                    className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1'
                  />
                </div>

                {/* Save Location */}
                <div>
                  <label className='mb-1.5 block text-xs font-semibold text-slate-700'>
                    Save location
                  </label>
                  <div className='flex items-center gap-2'>
                    <input
                      type='text'
                      value={saveLocation}
                      readOnly
                      placeholder='Select a folder...'
                      className='focus:border-brand focus:ring-brand/30 flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1'
                      onClick={() => setFolderPickerOpen(true)}
                    />
                    <button
                      type='button'
                      onClick={() => setFolderPickerOpen(true)}
                      className='rounded border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'
                    >
                      Browse
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Key Selection - Full Width */}
            <div className='mt-6 border-t border-slate-200 pt-6'>
              <div>
                <label className='mb-1.5 block text-xs font-semibold text-slate-700'>
                  Primary Key <span className='text-rose-500'>*</span>
                </label>
                <p className='mb-2 text-xs text-slate-600'>
                  Select a column that uniquely identifies each row.
                </p>
                <div className='relative'>
                  <select
                    value={selectedPrimaryKey}
                    onChange={(e) => handlePrimaryKeyChange(e.target.value)}
                    disabled={availableColumns.length === 0}
                    className='focus:border-brand focus:ring-brand/30 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400'
                  >
                    <option value=''>Select primary key</option>
                    {availableColumns.map((column) => (
                      <option key={column} value={column}>
                        {column}
                      </option>
                    ))}
                  </select>
                  <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                    <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                  </div>
                </div>
                {primaryKeyWarning && (
                  <div className='mt-2 rounded border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800'>
                    ⚠️ Warning: This column may not be unique. Please verify it
                    uniquely identifies each row.
                  </div>
                )}
              </div>
            </div>

            {/* Columns Selection - Collapsible */}
            {availableColumns.length > 0 && (
              <div className='mt-6 border-t border-slate-200 pt-6'>
                <details className='group'>
                  <summary className='cursor-pointer text-xs font-semibold text-slate-700 hover:text-slate-900'>
                    Select columns to include ({selectedColumns.size} of{' '}
                    {availableColumns.length} selected)
                  </summary>
                  <div className='mt-3 max-h-[200px] space-y-2 overflow-y-auto rounded border border-slate-200 bg-slate-50 p-3'>
                    {availableColumns.map((column) => (
                      <label
                        key={column}
                        className='flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900'
                      >
                        <input
                          type='checkbox'
                          checked={selectedColumns.has(column)}
                          onChange={() => handleColumnToggle(column)}
                          disabled={column === selectedPrimaryKey}
                          className='text-brand focus:ring-brand h-4 w-4 rounded border-slate-300 disabled:cursor-not-allowed'
                        />
                        <span
                          className={
                            column === selectedPrimaryKey ? 'font-semibold' : ''
                          }
                        >
                          {column}
                          {column === selectedPrimaryKey && (
                            <span className='ml-1 text-xs text-slate-500'>
                              (Primary Key)
                            </span>
                          )}
                        </span>
                      </label>
                    ))}
                  </div>
                </details>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4'>
            <button
              type='button'
              onClick={onClose}
              className='rounded border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'
            >
              Cancel
            </button>
            <button
              type='button'
              onClick={handleCreate}
              disabled={!canCreate}
              className='bg-brand rounded px-4 py-2 text-xs font-medium text-white shadow-sm hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300'
            >
              Create virtual table
            </button>
          </div>
        </div>
      </div>

      {/* Folder Picker Modal */}
      <FolderPickerModal
        open={folderPickerOpen}
        initialValue={saveLocation || null}
        onCancel={() => setFolderPickerOpen(false)}
        onSelect={handleSelectFolder}
      />
    </>
  );
}
