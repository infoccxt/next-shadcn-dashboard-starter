'use client';

import { useState, useMemo } from 'react';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  SparklesIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';

import { useI18n } from '@/components/layout/LanguageProvider';
import { Button } from '@/components/ui/Button';
import { functionDetails } from '@/features/ontology-manager/lib/mock-data';
import type { FunctionDetail } from '@/features/ontology-manager/lib/types';

export function FunctionPickerModal({
  open,
  onClose,
  onSelect,
  selectedId
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (func: FunctionDetail) => void;
  selectedId: string | null;
}) {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [previewId, setPreviewId] = useState<string | null>(selectedId);
  const [hasFilter, setHasFilter] = useState(false);

  const filtered = useMemo(() => {
    return functionDetails.filter((f) =>
      f.name.toLowerCase().includes(search.toLowerCase().trim())
    );
  }, [search]);

  const recents = functionDetails.slice(0, 3);
  const selected =
    functionDetails.find((f) => f.id === (previewId ?? selectedId)) ??
    filtered[0] ??
    null;

  const handleClearFilters = () => {
    setSearch('');
    setHasFilter(false);
  };

  if (!open) return null;

  return (
    <div className='fixed inset-0 z-[120] flex items-center justify-center px-4'>
      <div className='absolute inset-0 bg-slate-900/40' onClick={onClose} />
      <div className='relative z-10 flex h-[650px] max-h-[calc(100vh-60px)] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl'>
        {/* Header */}
        <div className='flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4'>
          <div>
            <h2 className='text-base font-semibold text-slate-900'>
              {t('Select function', '选择函数')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className='rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600'
          >
            <XMarkIcon className='h-5 w-5' />
          </button>
        </div>

        {/* Search and Filters */}
        <div className='space-y-3 border-b border-slate-200 bg-white px-6 py-4'>
          <div className='relative'>
            <MagnifyingGlassIcon className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400' />
            <input
              autoFocus
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (e.target.value.trim()) setHasFilter(true);
              }}
              placeholder={t('Search functions...', '搜索函数...')}
              className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-300 bg-white py-2 pr-3 pl-10 text-sm outline-none focus:ring-1'
            />
          </div>

          <div className='flex items-center gap-2'>
            <button className='inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50'>
              {t('Source', '来源')}
              <ChevronDownIcon className='h-3.5 w-3.5' />
            </button>
            {hasFilter && (
              <button
                onClick={handleClearFilters}
                className='text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700'
              >
                {t('Clear filters', '清除筛选')}
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className='flex min-h-0 flex-1 overflow-hidden'>
          {/* List Panel */}
          <div className='flex w-72 flex-col overflow-y-auto border-r border-slate-200 bg-slate-50'>
            {/* Recents Section */}
            {!hasFilter && recents.length > 0 && (
              <div className='flex-shrink-0 border-b border-slate-200'>
                <div className='px-4 py-3 text-xs font-bold tracking-wide text-slate-500 uppercase'>
                  {t('Recents', '最近使用')}
                </div>
                <div className='space-y-0.5 px-2 pb-2'>
                  {recents.map((f) => (
                    <button
                      key={f.id}
                      type='button'
                      onClick={() => setPreviewId(f.id)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-all ${
                        selected?.id === f.id
                          ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200'
                          : 'text-slate-700 hover:bg-slate-100/80'
                      }`}
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-600 ${
                          selected?.id === f.id
                            ? 'bg-slate-100'
                            : 'bg-slate-200'
                        }`}
                      >
                        <SparklesIcon className='h-4 w-4' />
                      </div>
                      <div className='min-w-0 flex-1'>
                        <p className='truncate text-sm font-medium'>{f.name}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* All Section */}
            <div className='flex-1 overflow-y-auto'>
              <div className='sticky top-0 bg-slate-50 px-4 py-3 text-xs font-bold tracking-wide text-slate-500 uppercase'>
                {t('All', '全部')}
              </div>
              <div className='space-y-0.5 px-2 pb-2'>
                {(search ? filtered : functionDetails).map((f) => (
                  <button
                    key={f.id}
                    type='button'
                    onClick={() => setPreviewId(f.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-all ${
                      selected?.id === f.id
                        ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200'
                        : 'text-slate-700 hover:bg-slate-100/80'
                    }`}
                  >
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-600 ${
                        selected?.id === f.id ? 'bg-slate-100' : 'bg-slate-200'
                      }`}
                    >
                      <SparklesIcon className='h-4 w-4' />
                    </div>
                    <div className='min-w-0 flex-1'>
                      <p className='truncate text-sm font-medium'>{f.name}</p>
                      <p className='truncate text-[11px] text-slate-500'>
                        {typeof f.source === 'string'
                          ? f.source
                          : `${f.source.path}:${f.source.line}`}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
              {filtered.length === 0 && search && (
                <div className='flex flex-col items-center justify-center py-8 text-center'>
                  <SparklesIcon className='mb-2 h-10 w-10 text-slate-200' />
                  <p className='text-xs font-medium text-slate-400'>
                    {t('No results found', '未找到结果')}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Preview Panel */}
          <div className='flex-1 overflow-y-auto bg-white'>
            {selected ? (
              <div className='space-y-6 p-8'>
                <div className='flex items-start justify-between'>
                  <div className='flex items-center gap-4'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-600'>
                      <SparklesIcon className='h-6 w-6' />
                    </div>
                    <div>
                      <h3 className='text-lg font-bold text-slate-900'>
                        {selected.name}
                      </h3>
                      <p className='mt-1 text-sm text-slate-600'>
                        {typeof selected.source === 'string'
                          ? selected.source
                          : `${selected.source.path}:${selected.source.line}`}
                      </p>
                    </div>
                  </div>
                </div>

                {selected.description && (
                  <p className='text-sm text-slate-600'>
                    {selected.description}
                  </p>
                )}

                {selected.inputs && selected.inputs.length > 0 && (
                  <div>
                    <p className='mb-4 text-xs font-bold tracking-wide text-slate-500 uppercase'>
                      {t('Input parameters', '输入参数')}
                    </p>
                    <div className='max-h-[300px] space-y-2 overflow-y-auto'>
                      {selected.inputs.map((input) => (
                        <div
                          key={input.name}
                          className='rounded-lg border border-slate-200 bg-white p-3.5 text-sm transition-colors hover:bg-slate-50'
                        >
                          <div className='mb-2 flex items-center justify-between'>
                            <p className='font-medium text-slate-900'>
                              {input.name}
                            </p>
                            <span className='text-[11px] font-semibold text-slate-500 uppercase'>
                              {input.type}
                            </span>
                          </div>
                          {input.description && (
                            <p className='text-xs text-slate-600'>
                              {input.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className='flex h-full flex-col items-center justify-center p-8 text-center'>
                <SparklesIcon className='mb-4 h-20 w-20 text-slate-100' />
                <p className='text-sm font-medium text-slate-400'>
                  {t('Select a function to view details', '选择函数查看详情')}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className='flex items-center justify-end gap-3 border-t border-slate-200 bg-white px-6 py-4'>
          <Button variant='outline' onClick={onClose}>
            {t('Cancel', '取消')}
          </Button>
          <Button
            variant='primary'
            onClick={() => {
              if (selected) {
                onSelect(selected);
                onClose();
              }
            }}
            disabled={!selected}
          >
            {t('Select', '选择')}
          </Button>
        </div>
      </div>
    </div>
  );
}
