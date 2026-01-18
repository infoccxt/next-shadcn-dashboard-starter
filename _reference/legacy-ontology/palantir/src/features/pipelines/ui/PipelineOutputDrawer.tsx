'use client';

import { useEffect, useState } from 'react';
import {
  ChevronRightIcon,
  EllipsisVerticalIcon
} from '@heroicons/react/24/outline';

type PipelineNode = {
  id: string;
  name: string;
  columnCount: number;
};

type PipelineOutputDrawerProps = {
  open: boolean;
  selectedNode: PipelineNode | null;
  onClose: () => void;
  onCreateOutput: (name: string) => void;
  t: (en: string, zh: string) => string;
};

export function PipelineOutputDrawer({
  open,
  selectedNode,
  onClose,
  onCreateOutput,
  t
}: PipelineOutputDrawerProps) {
  const [outputName, setOutputName] = useState(selectedNode?.name || 'Chunks');
  const isEntitiesOutput = outputName.toLowerCase().includes('entity');
  const mappedColumns = isEntitiesOutput
    ? [{ name: 'entityName', type: 'String' }]
    : [
        { name: 'embedding', type: 'Vector' },
        { name: 'summary', type: 'String' },
        { name: 'chunkId', type: 'String' },
        { name: 'chunkNumber', type: 'Integer' },
        { name: 'content', type: 'String' },
        { name: 'pageNumber', type: 'Integer' },
        { name: 'path', type: 'String' },
        { name: 'mediaReference', type: 'Media reference' },
        { name: 'mediaItemRid', type: 'String' }
      ];

  useEffect(() => {
    setOutputName(selectedNode?.name || 'Chunks');
  }, [selectedNode]);

  if (!open) return null;

  return (
    <>
      <div
        className='bg-foreground/20 fixed inset-0 z-40 backdrop-blur-[1px]'
        onClick={onClose}
      />
      <div className='border-border bg-card fixed top-0 right-0 z-50 flex h-full w-[420px] flex-col border-l shadow-2xl'>
        <div className='border-border flex items-center justify-between border-b px-4 py-3'>
          <button
            className='text-muted-foreground hover:text-foreground flex items-center gap-2 text-xs'
            onClick={onClose}
            aria-label='Back to outputs'
          >
            <ChevronRightIcon className='h-4 w-4 rotate-180' />
            {t('Back to outputs', '返回输出')}
          </button>
          <button
            className='text-muted-foreground hover:bg-muted rounded p-1'
            onClick={onClose}
            aria-label='Close output drawer'
          >
            <EllipsisVerticalIcon className='h-5 w-5' />
          </button>
        </div>

        <div className='flex-1 overflow-y-auto px-4 py-4 text-sm'>
          <label className='block'>
            <span className='text-muted-foreground mb-1 block text-xs font-medium'>
              {t('Dataset name', '数据集名称')}
            </span>
            <input
              value={outputName}
              onChange={(event) => setOutputName(event.target.value)}
              className='border-input text-foreground focus:border-primary w-full rounded-md border px-3 py-2 text-sm focus:outline-none'
              placeholder='Chunks'
            />
          </label>

          <p className='text-muted-foreground mt-2 text-xs'>
            {t(
              'Output will be created after first build',
              '输出将在首次构建后创建'
            )}
          </p>
          <p className='text-muted-foreground mt-1 text-xs'>
            {mappedColumns.length}/{mappedColumns.length}{' '}
            {t('columns mapped', '列已映射')}
          </p>

          <div className='mt-4 space-y-2 text-xs'>
            {[
              t('Configure expectations', '配置期望'),
              t('Configure write mode', '配置写入模式'),
              t('Configure write format', '配置写入格式'),
              t('Configure markings', '配置标记')
            ].map((label) => (
              <button
                key={label}
                className='border-border bg-card text-foreground hover:bg-muted flex w-full items-center justify-between rounded-md border px-3 py-2 font-medium'
              >
                <span>{label}</span>
                <ChevronRightIcon className='text-muted-foreground h-4 w-4' />
              </button>
            ))}
          </div>

          <div className='border-border text-muted-foreground mt-4 border-t pt-4 text-xs'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <span className='text-slate-400'>Q</span>
                <input
                  placeholder={t('Search columns...', '搜索列...')}
                  className='text-foreground placeholder:text-muted-foreground w-48 border-0 bg-transparent text-xs focus:outline-none'
                />
              </div>
              <label className='text-foreground flex items-center gap-2 text-xs'>
                <input
                  type='checkbox'
                  className='h-3 w-3 rounded border-slate-300'
                />
                {t('Show errors only', '仅显示错误')}
              </label>
            </div>

            <div className='mt-3 space-y-2'>
              {mappedColumns.map((column) => (
                <div
                  key={column.name}
                  className='border-border flex items-center justify-between rounded-md border bg-white px-2 py-1'
                >
                  <span className='inline-flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-[10px] text-slate-500'>
                    {column.type.slice(0, 1)}
                  </span>
                  <span className='ml-2 flex-1 text-xs text-slate-700'>
                    {column.name}
                  </span>
                  <span className='text-xs text-emerald-500'>✓</span>
                </div>
              ))}
            </div>

            <div className='mt-3 flex items-center gap-2'>
              <button className='rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600'>
                {t('Use upstream schema', '使用上游模式')}
              </button>
              <button className='rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600'>
                {t('Add column', '添加列')}
              </button>
            </div>
          </div>
        </div>

        <div className='border-border flex items-center justify-end gap-3 border-t px-4 py-3'>
          <button
            onClick={onClose}
            className='border-border bg-card text-foreground hover:bg-muted rounded-md border px-4 py-2 text-sm font-medium'
          >
            {t('Cancel', '取消')}
          </button>
          <button
            onClick={() => onCreateOutput(outputName)}
            className='bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 text-sm font-medium shadow-sm'
          >
            {t('Create output', '创建输出')}
          </button>
        </div>
      </div>
    </>
  );
}
