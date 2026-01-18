'use client';

import { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Folder,
  FileSpreadsheet,
  FileJson,
  Database,
  FileText,
  Plus,
  ChevronRight,
  ChevronDown,
  Trash2
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type FileType =
  | 'folder'
  | 'CSV'
  | 'Excel'
  | 'Parquet'
  | 'JSON'
  | 'Log'
  | 'Avro';

type FileSystemItem = {
  id: number;
  name: string;
  path: string;
  parentPath: string;
  type: FileType;
  size?: string;
  lastUpdated: string;
};

// Flat file system structure
const mockFileSystem: FileSystemItem[] = [
  // Root level folders
  {
    id: 1,
    name: 'archive',
    path: '/archive',
    parentPath: '/',
    type: 'folder',
    lastUpdated: 'Jan 15, 2024'
  },
  {
    id: 2,
    name: 'raw',
    path: '/raw',
    parentPath: '/',
    type: 'folder',
    lastUpdated: 'Feb 20, 2024'
  },
  {
    id: 3,
    name: 'processed',
    path: '/processed',
    parentPath: '/',
    type: 'folder',
    lastUpdated: 'Feb 18, 2024'
  },
  {
    id: 4,
    name: 'logs',
    path: '/logs',
    parentPath: '/',
    type: 'folder',
    lastUpdated: 'Feb 19, 2024'
  },

  // Root level files
  {
    id: 5,
    name: 'readme.txt',
    path: '/readme.txt',
    parentPath: '/',
    type: 'Log',
    size: '2 KB',
    lastUpdated: 'Jan 01, 2024'
  },
  {
    id: 6,
    name: 'config.json',
    path: '/config.json',
    parentPath: '/',
    type: 'JSON',
    size: '5 KB',
    lastUpdated: 'Jan 10, 2024'
  },

  // /archive folder files
  {
    id: 7,
    name: 'old_data_2022.csv',
    path: '/archive/old_data_2022.csv',
    parentPath: '/archive',
    type: 'CSV',
    size: '15 MB',
    lastUpdated: 'Dec 31, 2022'
  },
  {
    id: 8,
    name: 'backup_2023.parquet',
    path: '/archive/backup_2023.parquet',
    parentPath: '/archive',
    type: 'Parquet',
    size: '450 MB',
    lastUpdated: 'Dec 31, 2023'
  },
  {
    id: 9,
    name: 'archive_metadata.json',
    path: '/archive/archive_metadata.json',
    parentPath: '/archive',
    type: 'JSON',
    size: '8 KB',
    lastUpdated: 'Jan 15, 2024'
  },

  // /raw folder files
  {
    id: 10,
    name: 'plant_downtime.csv',
    path: '/raw/plant_downtime.csv',
    parentPath: '/raw',
    type: 'CSV',
    size: '3.4 MB',
    lastUpdated: 'Feb 14, 2024'
  },
  {
    id: 11,
    name: 'maintenance_logs_q1.json',
    path: '/raw/maintenance_logs_q1.json',
    parentPath: '/raw',
    type: 'JSON',
    size: '128 KB',
    lastUpdated: 'Feb 12, 2024'
  },
  {
    id: 12,
    name: 'telemetry_history.parquet',
    path: '/raw/telemetry_history.parquet',
    parentPath: '/raw',
    type: 'Parquet',
    size: '2.1 GB',
    lastUpdated: 'Jan 01, 2024'
  },
  {
    id: 13,
    name: 'employee_shifts.xlsx',
    path: '/raw/employee_shifts.xlsx',
    parentPath: '/raw',
    type: 'Excel',
    size: '45 KB',
    lastUpdated: 'Dec 20, 2023'
  },

  // /raw subfolders
  {
    id: 14,
    name: 'iot_sensors',
    path: '/raw/iot_sensors',
    parentPath: '/raw',
    type: 'folder',
    lastUpdated: 'Feb 15, 2024'
  },
  {
    id: 15,
    name: 'finance',
    path: '/raw/finance',
    parentPath: '/raw',
    type: 'folder',
    lastUpdated: 'Feb 16, 2024'
  },
  {
    id: 16,
    name: 'hr',
    path: '/raw/hr',
    parentPath: '/raw',
    type: 'folder',
    lastUpdated: 'Feb 17, 2024'
  },

  // /raw/iot_sensors folder files
  {
    id: 17,
    name: 'sensor_data_2023.csv',
    path: '/raw/iot_sensors/sensor_data_2023.csv',
    parentPath: '/raw/iot_sensors',
    type: 'CSV',
    size: '125 MB',
    lastUpdated: 'Feb 15, 2024'
  },
  {
    id: 18,
    name: 'sensor_metadata.json',
    path: '/raw/iot_sensors/sensor_metadata.json',
    parentPath: '/raw/iot_sensors',
    type: 'JSON',
    size: '12 KB',
    lastUpdated: 'Feb 14, 2024'
  },
  {
    id: 19,
    name: 'sensor_archive.parquet',
    path: '/raw/iot_sensors/sensor_archive.parquet',
    parentPath: '/raw/iot_sensors',
    type: 'Parquet',
    size: '850 MB',
    lastUpdated: 'Feb 10, 2024'
  },

  // /raw/finance folder files
  {
    id: 20,
    name: 'transactions_2024.csv',
    path: '/raw/finance/transactions_2024.csv',
    parentPath: '/raw/finance',
    type: 'CSV',
    size: '45 MB',
    lastUpdated: 'Feb 16, 2024'
  },
  {
    id: 21,
    name: 'budget_report.xlsx',
    path: '/raw/finance/budget_report.xlsx',
    parentPath: '/raw/finance',
    type: 'Excel',
    size: '2.3 MB',
    lastUpdated: 'Feb 15, 2024'
  },
  {
    id: 22,
    name: 'financial_data.parquet',
    path: '/raw/finance/financial_data.parquet',
    parentPath: '/raw/finance',
    type: 'Parquet',
    size: '320 MB',
    lastUpdated: 'Feb 14, 2024'
  },

  // /raw/hr folder files
  {
    id: 23,
    name: 'employee_data.csv',
    path: '/raw/hr/employee_data.csv',
    parentPath: '/raw/hr',
    type: 'CSV',
    size: '1.2 MB',
    lastUpdated: 'Feb 17, 2024'
  },
  {
    id: 24,
    name: 'payroll.xlsx',
    path: '/raw/hr/payroll.xlsx',
    parentPath: '/raw/hr',
    type: 'Excel',
    size: '850 KB',
    lastUpdated: 'Feb 16, 2024'
  },

  // /processed folder files
  {
    id: 25,
    name: 'aggregated_data.parquet',
    path: '/processed/aggregated_data.parquet',
    parentPath: '/processed',
    type: 'Parquet',
    size: '1.5 GB',
    lastUpdated: 'Feb 18, 2024'
  },
  {
    id: 26,
    name: 'processed_summary.csv',
    path: '/processed/processed_summary.csv',
    parentPath: '/processed',
    type: 'CSV',
    size: '25 MB',
    lastUpdated: 'Feb 17, 2024'
  },
  {
    id: 27,
    name: 'processing_log.json',
    path: '/processed/processing_log.json',
    parentPath: '/processed',
    type: 'JSON',
    size: '15 KB',
    lastUpdated: 'Feb 18, 2024'
  },

  // /logs folder files
  {
    id: 28,
    name: 'server_error.log',
    path: '/logs/server_error.log',
    parentPath: '/logs',
    type: 'Log',
    size: '12 KB',
    lastUpdated: 'Just now'
  },
  {
    id: 29,
    name: 'application.log',
    path: '/logs/application.log',
    parentPath: '/logs',
    type: 'Log',
    size: '8 MB',
    lastUpdated: 'Feb 19, 2024'
  },
  {
    id: 30,
    name: 'access.log',
    path: '/logs/access.log',
    parentPath: '/logs',
    type: 'Log',
    size: '15 MB',
    lastUpdated: 'Feb 19, 2024'
  }
];

const getFileIcon = (
  type: FileType
): { Icon: LucideIcon; className: string } => {
  switch (type) {
    case 'folder':
      return { Icon: Folder, className: 'w-5 h-5 text-blue-400' };
    case 'CSV':
    case 'Excel':
      return { Icon: FileSpreadsheet, className: 'w-5 h-5 text-green-600' };
    case 'Parquet':
    case 'Avro':
      return { Icon: Database, className: 'w-5 h-5 text-purple-600' };
    case 'JSON':
      return { Icon: FileJson, className: 'w-5 h-5 text-yellow-600' };
    case 'Log':
      return { Icon: FileText, className: 'w-5 h-5 text-slate-500' };
    default:
      return { Icon: FileText, className: 'w-5 h-5 text-slate-500' };
  }
};

const getSyncName = (path: string): string => {
  const parts = path.split('/').filter(Boolean);
  return parts[parts.length - 1]?.replace(/\.[^/.]+$/, '') || 'unknown';
};

export default function DataConnectionSourceExplorePage() {
  const params = useParams<{ sourceId: string }>();
  const router = useRouter();
  const sourceId = params?.sourceId ?? 'source';
  const [selected, setSelected] = useState<string[]>([]);
  const [runAfter, setRunAfter] = useState(true);
  const [currentPath, setCurrentPath] = useState('/');
  const [expandedPaths, setExpandedPaths] = useState<Set<string>>(
    new Set(['/'])
  );
  const [filterText, setFilterText] = useState('');

  // Get folders for tree navigation
  const folders = useMemo(() => {
    return mockFileSystem.filter((item) => item.type === 'folder');
  }, []);

  // Get current directory items (files and folders where parentPath === currentPath)
  const currentFiles = useMemo(() => {
    const items = mockFileSystem.filter(
      (item) => item.parentPath === currentPath
    );
    if (!filterText) return items;
    const lowerFilter = filterText.toLowerCase();
    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(lowerFilter) ||
        item.path.toLowerCase().includes(lowerFilter)
    );
  }, [currentPath, filterText]);

  // Get children folders for a given path
  const getChildFolders = (parentPath: string) => {
    return folders.filter((folder) => folder.parentPath === parentPath);
  };

  // Get all selected files from the entire file system (not just current folder)
  const selectedRows = useMemo(() => {
    return mockFileSystem.filter(
      (item) => selected.includes(item.path) && item.type !== 'folder'
    );
  }, [selected]);

  const breadcrumbs = useMemo(() => {
    const parts = currentPath.split('/').filter(Boolean);
    return ['bucket-theme-park-data', ...parts];
  }, [currentPath]);

  const handleCreateSync = () => {
    if (selectedRows.length === 0) return;

    toast.success('Sync created successfully and scheduled to run.', {
      action: {
        label: 'View in Edit Syncs',
        onClick: () => {
          router.push(
            `/app/projects/data-connection/sources/${sourceId}/edit-syncs`
          );
        }
      },
      duration: 5000
    });
  };

  const toggleTreeNode = (path: string) => {
    setExpandedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  const renderTree = (parentPath: string, level = 0) => {
    const childFolders = getChildFolders(parentPath);
    if (childFolders.length === 0) return null;

    return childFolders.map((folder) => {
      const hasChildren = getChildFolders(folder.path).length > 0;
      const isExpanded = expandedPaths.has(folder.path);
      const isSelected = currentPath === folder.path;

      return (
        <div key={folder.path}>
          <div
            className={`flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-xs ${
              isSelected
                ? 'bg-blue-50 font-semibold text-blue-700'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
            style={{ paddingLeft: `${level * 12 + 8}px` }}
            onClick={() => {
              if (hasChildren) {
                toggleTreeNode(folder.path);
              }
              setCurrentPath(folder.path);
            }}
          >
            {hasChildren ? (
              <span className='flex w-3 items-center justify-center'>
                {isExpanded ? (
                  <ChevronDown className='h-3 w-3' />
                ) : (
                  <ChevronRight className='h-3 w-3' />
                )}
              </span>
            ) : (
              <span className='w-3' />
            )}
            <Folder className='h-4 w-4 text-blue-400' />
            <span className='truncate'>{folder.name}</span>
          </div>
          {hasChildren && isExpanded && (
            <div>{renderTree(folder.path, level + 1)}</div>
          )}
        </div>
      );
    });
  };

  return (
    <div className='flex h-full min-h-[calc(100vh-260px)]'>
      <div className='grid h-full flex-1 gap-4 lg:grid-cols-[240px_1fr_320px]'>
        {/* Left Sidebar - Tree Navigator */}
        <aside className='flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white'>
          <div className='flex-shrink-0 border-b border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700'>
            Explore this source
          </div>
          <div className='min-h-0 flex-1 overflow-y-auto p-2'>
            <div
              className={`flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-xs ${
                currentPath === '/'
                  ? 'bg-blue-50 font-semibold text-blue-700'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
              onClick={() => setCurrentPath('/')}
            >
              <Folder className='h-4 w-4 text-blue-400' />
              <span className='truncate'>bucket-theme-park-data</span>
            </div>
            {renderTree('/')}
          </div>
        </aside>

        {/* Middle Section - File Browser */}
        <section className='flex h-full flex-col rounded-lg border border-slate-200 bg-white'>
          <div className='flex items-center justify-between border-b border-slate-200 px-3 py-2'>
            <div className='flex items-center gap-2'>
              <div className='text-xs font-semibold text-slate-700'>
                Preview
              </div>
              <div className='flex items-center gap-1 text-[11px] text-slate-500'>
                <span className='text-slate-300'>›</span>
                {breadcrumbs.map((crumb, idx) => (
                  <span key={idx} className='flex items-center gap-1'>
                    <span className='text-slate-600'>{crumb}</span>
                    {idx < breadcrumbs.length - 1 && (
                      <span className='text-slate-300'>/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
            <div className='flex items-center gap-2 text-[11px] text-slate-500'>
              Create a sync with{' '}
              <span className='rounded bg-slate-100 px-2 py-0.5'>root</span>
              <span className='rounded bg-slate-100 px-2 py-0.5'>
                {selectedRows.length} filters
              </span>
              <button className='rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50'>
                Add sync →
              </button>
            </div>
          </div>

          <div className='flex items-center gap-2 border-b border-slate-200 p-3'>
            {currentPath !== '/' && (
              <button
                type='button'
                onClick={() => {
                  const parentPath =
                    currentPath.split('/').slice(0, -1).join('/') || '/';
                  setCurrentPath(parentPath);
                }}
                className='hover:border-brand hover:text-brand flex h-8 w-8 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 transition-all hover:bg-slate-50'
                title='Go back'
              >
                <ChevronRight size={16} className='rotate-180' />
              </button>
            )}
            <input
              placeholder='Filter files...'
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className='focus:border-brand focus:ring-brand/30 flex-1 rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
            />
          </div>

          <div className='flex-1 overflow-x-auto overflow-y-auto'>
            <table className='w-full text-left text-xs'>
              <thead className='sticky top-0 z-10 bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                <tr>
                  <th className='w-10 px-3 py-2' />
                  <th className='w-8 px-3 py-2' />
                  <th className='px-3 py-2'>Name</th>
                  <th className='px-3 py-2'>Path</th>
                  <th className='px-3 py-2'>Size</th>
                  <th className='px-3 py-2'>Type</th>
                  <th className='px-3 py-2'>Last updated</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-slate-200'>
                {currentFiles.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className='px-3 py-8 text-center text-xs text-slate-500'
                    >
                      No items in this folder
                    </td>
                  </tr>
                ) : (
                  currentFiles.map((item) => {
                    const isSelected = selected.includes(item.path);
                    const isFolder = item.type === 'folder';

                    const handleRowClick = (e: React.MouseEvent) => {
                      // Don't trigger row click if clicking on a button
                      if ((e.target as HTMLElement).closest('button')) {
                        return;
                      }
                      if (isFolder) {
                        setCurrentPath(item.path);
                      } else {
                        // For files, toggle selection on row click
                        setSelected((prev) =>
                          prev.includes(item.path)
                            ? prev.filter((p) => p !== item.path)
                            : [...prev, item.path]
                        );
                      }
                    };

                    return (
                      <tr
                        key={item.path}
                        className={`group transition-colors hover:bg-slate-50 ${
                          isFolder ? 'cursor-pointer' : 'cursor-default'
                        } ${!isFolder && isSelected ? 'bg-blue-50/50' : ''}`}
                        onClick={handleRowClick}
                      >
                        <td className='px-3 py-2'>
                          {isFolder ? (
                            <button
                              type='button'
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentPath(item.path);
                              }}
                              className='hover:border-brand hover:text-brand flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 transition-all hover:bg-slate-50'
                              title='Open folder'
                            >
                              <ChevronRight size={16} />
                            </button>
                          ) : (
                            <button
                              type='button'
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelected((prev) =>
                                  prev.includes(item.path)
                                    ? prev.filter((p) => p !== item.path)
                                    : [...prev, item.path]
                                );
                              }}
                              className={`flex h-6 w-6 items-center justify-center rounded border transition-all ${
                                isSelected
                                  ? 'border-brand text-brand scale-110 bg-blue-50'
                                  : 'group-hover:border-brand group-hover:text-brand border-slate-200 bg-white text-slate-600 group-hover:scale-110 hover:bg-slate-50'
                              }`}
                              title={
                                isSelected ? 'Remove from sync' : 'Add to sync'
                              }
                            >
                              <Plus size={16} />
                            </button>
                          )}
                        </td>
                        <td className='px-3 py-2'>
                          {(() => {
                            const { Icon, className } = getFileIcon(item.type);
                            return <Icon className={className} />;
                          })()}
                        </td>
                        <td className='px-3 py-2 font-medium text-slate-900'>
                          {item.name}
                        </td>
                        <td className='px-3 py-2 text-slate-600'>
                          {item.path}
                        </td>
                        <td className='px-3 py-2 text-slate-600'>
                          {item.size || '-'}
                        </td>
                        <td className='px-3 py-2 text-slate-600'>
                          {item.type === 'folder' ? 'Folder' : item.type}
                        </td>
                        <td className='px-3 py-2 text-slate-600'>
                          {item.lastUpdated}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right Sidebar - Staging Area */}
        <aside className='flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white'>
          <div className='flex-shrink-0 border-b border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700'>
            Resources to sync ({selectedRows.length})
          </div>
          <div className='min-h-0 flex-1 overflow-y-auto p-3'>
            <button
              type='button'
              disabled={selectedRows.length === 0}
              className={`w-full rounded px-3 py-2 text-sm font-semibold text-white transition-colors ${
                selectedRows.length === 0
                  ? 'cursor-not-allowed bg-slate-300'
                  : 'bg-brand hover:bg-blue-600'
              }`}
              onClick={handleCreateSync}
            >
              Create sync for {selectedRows.length} dataset
              {selectedRows.length !== 1 ? 's' : ''} →
            </button>
            <label className='mt-3 flex items-center gap-2 text-xs text-slate-700'>
              <input
                type='checkbox'
                checked={runAfter}
                onChange={(e) => setRunAfter(e.target.checked)}
              />
              Run sync after creating
            </label>
            <div className='mt-2 text-[11px] text-slate-500'>
              New syncs will be placed in /Ontologize Public-33fd9b/[Taylor]
              Data Connection Lesson/raw.
            </div>

            <div className='mt-4 space-y-2'>
              {selectedRows.length === 0 ? (
                <div className='rounded-lg border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-600'>
                  <div className='mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-500'>
                    <Plus className='h-5 w-5' />
                  </div>
                  Add resources to create a Sync
                  <div className='mt-1 text-[11px] text-slate-500'>
                    Add resources here to begin the Sync creation process.
                  </div>
                </div>
              ) : (
                selectedRows.map((row) => {
                  const { Icon, className } = getFileIcon(row.type);
                  return (
                    <div
                      key={row.path}
                      className='group relative rounded border border-slate-200 bg-white p-2.5 text-xs'
                    >
                      <div className='flex items-start gap-2'>
                        <Icon className={className} />
                        <div className='min-w-0 flex-1'>
                          <div className='truncate font-semibold text-slate-900'>
                            {row.name}
                          </div>
                          <div className='mt-0.5 text-[11px] text-slate-500'>
                            Sync as:{' '}
                            <span className='font-medium'>
                              {getSyncName(row.path)}
                            </span>
                          </div>
                        </div>
                        <button
                          type='button'
                          onClick={() =>
                            setSelected((prev) =>
                              prev.filter((p) => p !== row.path)
                            )
                          }
                          className='ml-2 flex h-5 w-5 items-center justify-center rounded text-slate-400 opacity-0 transition-colors group-hover:opacity-100 hover:bg-slate-100 hover:text-red-600'
                          title='Remove'
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className='mt-6 text-[11px] text-slate-500'>
              Run after creating:{' '}
              <span className='font-semibold text-slate-700'>
                {runAfter ? 'On' : 'Off'}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
