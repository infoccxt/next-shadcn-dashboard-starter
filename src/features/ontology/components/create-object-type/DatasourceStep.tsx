'use client';

import {
  CheckIcon,
  ChevronDownIcon,
  CircleStackIcon,
  LinkIcon,
  MagnifyingGlassIcon,
  ServerIcon,
  Squares2X2Icon,
  TableCellsIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/shared/i18n-provider';
import type { DatasetPickerResult } from './DatasetPickerModal';

type DatasourceMode = 'none' | 'existing';

type Props = {
  datasourceMode: DatasourceMode;
  setDatasourceMode: (mode: DatasourceMode) => void;
  selectedDataset: DatasetPickerResult | null;
  setSelectedDataset: (dataset: DatasetPickerResult | null) => void;
  connectionDisplayName: string;
  setConnectionDisplayName: (name: string) => void;
  selectedLocation: string | null;
  setSelectedLocation: (location: string | null) => void;
  onOpenDatasetModal: () => void;
  onOpenFolderModal: () => void;
  availableDatasets: DatasetPickerResult[];
};

function getJdbcUrlUpToPort(jdbcUrl: string): string {
  const match = jdbcUrl.match(/^(jdbc:\w+:\/\/[^\/]+:\d+)/);
  return match ? match[1] : jdbcUrl;
}

export function DatasourceStep({
  datasourceMode,
  setDatasourceMode,
  selectedDataset,
  setSelectedDataset,
  connectionDisplayName,
  setConnectionDisplayName,
  selectedLocation,
  setSelectedLocation,
  onOpenDatasetModal,
  onOpenFolderModal,
  availableDatasets
}: Props) {
  const { t } = useI18n();

  return (
    <div className='flex min-h-0 flex-1 flex-col'>
      <p className='text-muted-foreground text-xs font-semibold'>
        {t('STEP 1', '步骤 1')}
      </p>
      <h2 className='text-foreground mt-1 text-lg font-semibold'>
        {t('Object type backing', '对象类型数据源')}
      </h2>

      <div className='mt-5'>
        <p className='text-foreground text-sm font-medium'>
          {t('Datasource', '数据源')}
        </p>
        <div className='mt-3 grid gap-4 md:grid-cols-2'>
          <button
            type='button'
            className={`bg-card relative rounded border px-5 py-4 text-left transition ${
              datasourceMode === 'existing'
                ? 'border-primary ring-brand/30 ring-1'
                : 'border-border hover:border-input'
            }`}
            onClick={() => {
              setDatasourceMode('existing');
              setSelectedLocation(null);
            }}
          >
            {datasourceMode === 'existing' && (
              <span className='text-primary bg-card absolute top-4 right-4 flex h-6 w-6 items-center justify-center rounded-full'>
                <CheckIcon className='h-5 w-5' />
              </span>
            )}
            <div className='flex items-center gap-3'>
              <div className='border-border bg-card flex h-9 w-9 items-center justify-center rounded border'>
                <Squares2X2Icon className='text-muted-foreground h-5 w-5' />
              </div>
              <div>
                <p className='text-foreground text-sm font-medium'>
                  {t('Use existing datasource', '使用现有数据源')}
                </p>
                <p className='text-muted-foreground mt-0.5 text-xs'>
                  {t(
                    'Select a preexisting Foundry datasource',
                    '选择现有的 Foundry 数据源'
                  )}
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {datasourceMode === 'existing' && (
        <div className='mt-6'>
          <p className='text-foreground text-sm font-medium'>
            {t(
              'Select a datasource to back this object type',
              '选择数据源以支持此对象类型'
            )}
          </p>

          <div className='border-border bg-card mt-3 rounded-lg border p-4'>
            <div className='space-y-4'>
              <div className='flex items-start gap-3'>
                <div className='border-border bg-muted mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border'>
                  <LinkIcon className='text-muted-foreground h-4 w-4' />
                </div>
                <div className='min-w-0 flex-1'>
                  <label className='text-muted-foreground mb-1.5 block text-xs font-medium'>
                    {t('Connection name', '数据连接名称')}
                  </label>
                  <div className='flex items-center gap-3'>
                    <div className='relative flex-1'>
                      <select
                        value={connectionDisplayName}
                        onChange={(e) => {
                          const selected = availableDatasets.find(
                            (ds) => ds.connectionName === e.target.value
                          );
                          if (selected) {
                            setConnectionDisplayName(selected.connectionName);
                            setSelectedDataset(selected);
                          }
                        }}
                        className='focus:border-primary focus:ring-ring/20 border-input bg-card text-foreground w-full appearance-none rounded-md border px-3 py-2 pr-8 text-sm outline-none focus:ring-1'
                      >
                        <option value=''>
                          {t('Select connection', '选择连接')}
                        </option>
                        {availableDatasets.map((ds) => (
                          <option
                            key={ds.connectionName}
                            value={ds.connectionName}
                          >
                            {ds.connectionName}
                          </option>
                        ))}
                      </select>
                      <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                        <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                      </div>
                    </div>
                    <button
                      type='button'
                      className='border-input bg-card text-foreground hover:bg-muted mt-6 inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium'
                      onClick={onOpenDatasetModal}
                    >
                      <MagnifyingGlassIcon className='h-4 w-4' />
                      {t('Select datasource', '选择数据源')}
                    </button>
                  </div>
                </div>
              </div>

              {selectedDataset ? (
                <>
                  <div className='flex items-start gap-3'>
                    <div className='border-border bg-muted mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border'>
                      <ServerIcon className='text-muted-foreground h-4 w-4' />
                    </div>
                    <div className='min-w-0 flex-1'>
                      <label className='text-muted-foreground mb-1.5 block text-xs font-medium'>
                        {t('Connection info', '连接信息')}
                      </label>
                      <div className='relative'>
                        <select
                          value={selectedDataset.jdbcUrl}
                          onChange={(e) => {
                            const selected = availableDatasets.find(
                              (ds) => ds.jdbcUrl === e.target.value
                            );
                            if (selected) {
                              setSelectedDataset(selected);
                              setConnectionDisplayName(selected.connectionName);
                            }
                          }}
                          className='focus:border-primary focus:ring-ring/20 border-input bg-card text-foreground w-full appearance-none rounded-md border px-3 py-2 pr-8 text-sm outline-none focus:ring-1'
                        >
                          {availableDatasets.map((ds) => {
                            const urlUpToPort = getJdbcUrlUpToPort(ds.jdbcUrl);
                            return (
                              <option key={ds.jdbcUrl} value={ds.jdbcUrl}>
                                {ds.protocol} · {urlUpToPort}
                              </option>
                            );
                          })}
                        </select>
                        <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                          <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='grid grid-cols-2 gap-4'>
                    <div className='flex items-start gap-3'>
                      <div className='border-border bg-muted mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border'>
                        <CircleStackIcon className='text-muted-foreground h-4 w-4' />
                      </div>
                      <div className='min-w-0 flex-1'>
                        <label className='text-muted-foreground mb-1.5 block text-xs font-medium'>
                          {t('Database', '数据库')}
                        </label>
                        <div className='relative'>
                          <select
                            value={selectedDataset.database}
                            onChange={(e) => {
                              const selected = availableDatasets.find(
                                (ds) => ds.database === e.target.value
                              );
                              if (selected) {
                                setSelectedDataset(selected);
                                setConnectionDisplayName(
                                  selected.connectionName
                                );
                              }
                            }}
                            className='focus:border-primary focus:ring-ring/20 border-input bg-card text-foreground w-full appearance-none rounded-md border px-3 py-2 pr-8 text-sm outline-none focus:ring-1'
                          >
                            {availableDatasets.map((ds) => (
                              <option key={ds.database} value={ds.database}>
                                {ds.database}
                              </option>
                            ))}
                          </select>
                          <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                            <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className='flex items-start gap-3'>
                      <div className='border-border bg-muted mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border'>
                        <TableCellsIcon className='text-muted-foreground h-4 w-4' />
                      </div>
                      <div className='min-w-0 flex-1'>
                        <label className='text-muted-foreground mb-1.5 block text-xs font-medium'>
                          {t('Table', '表名')}
                        </label>
                        <div className='relative'>
                          <select
                            value={selectedDataset.table}
                            onChange={(e) => {
                              const selected = availableDatasets.find(
                                (ds) => ds.table === e.target.value
                              );
                              if (selected) {
                                setSelectedDataset(selected);
                                setConnectionDisplayName(
                                  selected.connectionName
                                );
                              }
                            }}
                            className='focus:border-primary focus:ring-ring/20 border-input bg-card text-foreground w-full appearance-none rounded-md border px-3 py-2 pr-8 text-sm outline-none focus:ring-1'
                          >
                            {availableDatasets
                              .filter(
                                (ds) => ds.database === selectedDataset.database
                              )
                              .map((ds) => (
                                <option key={ds.table} value={ds.table}>
                                  {ds.table}
                                </option>
                              ))}
                          </select>
                          <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                            <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className='border-border bg-muted rounded-md border px-4 py-6 text-center'>
                  <TableCellsIcon className='text-muted-foreground mx-auto mb-2 h-8 w-8' />
                  <p className='text-muted-foreground text-sm'>
                    {t('No datasource selected', '未选择数据源')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {datasourceMode === 'none' && (
        <div className='mt-6'>
          <p className='text-foreground text-sm font-medium'>
            {t(
              'Select a location to generate a dataset for permissions',
              '选择位置以生成权限数据集'
            )}
          </p>
          <div className='border-border bg-card mt-2 flex items-center justify-between rounded border px-4 py-3'>
            <div className='text-muted-foreground flex items-center gap-2 text-sm'>
              <MagnifyingGlassIcon className='text-muted-foreground h-5 w-5' />
              <span>
                {selectedLocation || t('No location selected', '未选择位置')}
              </span>
            </div>
            <button
              type='button'
              className='border-input bg-card text-foreground hover:bg-muted rounded border px-4 py-2 text-sm font-medium'
              onClick={onOpenFolderModal}
            >
              {t('Select folder', '选择文件夹')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
