'use client';

import { useState, useMemo } from 'react';
import {
  CubeIcon,
  MagnifyingGlassIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

import { useI18n } from '@/components/layout/LanguageProvider';
import { Button } from '@/components/ui/Button';
import { wizardObjectTypes } from '@/features/ontology-manager/lib/mock-data';
import type {
  WizardObjectType,
  WizardProperty
} from '@/features/ontology-manager/lib/types';

function WizardPropertyIcon({ type }: { type: WizardProperty['type'] }) {
  if (type === 'Date') {
    return (
      <div className='flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-slate-600'>
        <svg viewBox='0 0 20 20' className='h-3.5 w-3.5' fill='currentColor'>
          <path
            fillRule='evenodd'
            d='M6 2a1 1 0 000 2h8a1 1 0 100-2H6zM5 5a3 3 0 00-3 3v7a3 3 0 003 3h10a3 3 0 003-3V8a3 3 0 00-3-3H5zm1 5a1 1 0 100 2h8a1 1 0 100-2H6z'
            clipRule='evenodd'
          />
        </svg>
      </div>
    );
  }

  return (
    <div className='flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-slate-600'>
      <span className='text-[10px] font-semibold'>&quot;</span>
    </div>
  );
}

export function ObjectTypePickerModal({
  open,
  onClose,
  onSelect,
  selectedId,
  objectTypes
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (objectType: WizardObjectType) => void;
  selectedId: string | null;
  objectTypes?: WizardObjectType[];
}) {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [previewId, setPreviewId] = useState<string | null>(selectedId);
  const availableObjectTypes = objectTypes ?? wizardObjectTypes;

  const filtered = useMemo(() => {
    return availableObjectTypes.filter((o) =>
      o.name.toLowerCase().includes(search.toLowerCase().trim())
    );
  }, [availableObjectTypes, search]);

  const recents = availableObjectTypes.slice(0, 3);
  const selected =
    availableObjectTypes.find((o) => o.id === (previewId ?? selectedId)) ??
    filtered[0] ??
    null;

  if (!open) return null;

  return (
    <div className='fixed inset-0 z-[120] flex items-center justify-center px-4'>
      <div className='absolute inset-0 bg-black/20' onClick={onClose} />
      <div className='relative z-10 flex h-[680px] max-h-[calc(100vh-40px)] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg'>
        {/* Header */}
        <div className='flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4'>
          <h2 className='text-base font-semibold text-slate-900'>
            {t('Select object type', '选择对象类型')}
          </h2>
          <button
            onClick={onClose}
            className='rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600'
          >
            <XMarkIcon className='h-5 w-5' />
          </button>
        </div>

        {/* Search and Filters */}
        <div className='border-b border-slate-200 bg-white px-6 py-3'>
          <div className='relative'>
            <MagnifyingGlassIcon className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400' />
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('Search object types...', '搜索对象类型...')}
              className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 transition-colors outline-none placeholder:text-slate-400 focus:ring-1'
            />
          </div>
        </div>

        {/* Content */}
        <div className='flex min-h-0 flex-1 overflow-hidden'>
          {/* List Panel */}
          <div className='w-72 overflow-y-auto border-r border-slate-200 bg-slate-50'>
            {/* Recents Section */}
            {!search && recents.length > 0 && (
              <div className='border-b border-slate-200'>
                <div className='px-4 py-3'>
                  <p className='text-xs font-semibold tracking-wide text-slate-500 uppercase'>
                    {t('Recents', '最近使用')}
                  </p>
                </div>
                <div className='space-y-1 px-3 pb-3'>
                  {recents.map((o) => (
                    <button
                      key={o.id}
                      type='button'
                      onClick={() => setPreviewId(o.id)}
                      className={`flex w-full items-center gap-2.5 rounded px-2.5 py-1.5 text-left transition-colors ${
                        selected?.id === o.id
                          ? 'bg-brand/10 text-slate-900'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded ${
                          selected?.id === o.id
                            ? 'bg-brand text-white'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        <CubeIcon className='h-3.5 w-3.5' />
                      </div>
                      <div className='min-w-0 flex-1'>
                        <p className='truncate text-sm leading-tight font-medium'>
                          {o.name}
                        </p>
                        <p className='truncate text-xs leading-tight text-slate-500'>
                          {o.objectCountLabel}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* All Section */}
            <div>
              <div className='sticky top-0 border-b border-slate-200 bg-slate-50 px-4 py-3'>
                <p className='text-xs font-semibold tracking-wide text-slate-500 uppercase'>
                  {t('All', '全部')} (
                  {(search ? filtered : availableObjectTypes).length})
                </p>
              </div>
              <div className='space-y-1 px-3 py-3'>
                {(search ? filtered : availableObjectTypes).map((o) => (
                  <button
                    key={o.id}
                    type='button'
                    onClick={() => setPreviewId(o.id)}
                    className={`flex w-full items-center gap-2.5 rounded px-2.5 py-1.5 text-left transition-colors ${
                      selected?.id === o.id
                        ? 'bg-brand/10 text-slate-900'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded ${
                        selected?.id === o.id
                          ? 'bg-brand text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      <CubeIcon className='h-3.5 w-3.5' />
                    </div>
                    <div className='min-w-0 flex-1'>
                      <p className='truncate text-sm leading-tight font-medium'>
                        {o.name}
                      </p>
                      <p className='truncate text-xs leading-tight text-slate-500'>
                        {o.objectCountLabel}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
              {filtered.length === 0 && search && (
                <div className='flex flex-col items-center justify-center py-12 text-center'>
                  <CubeIcon className='mb-3 h-12 w-12 text-slate-300' />
                  <p className='text-sm font-medium text-slate-600'>
                    {t('No results found', '未找到结果')}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Preview Panel */}
          <div className='flex-1 overflow-y-auto bg-white'>
            {selected ? (
              <div className='space-y-5 p-6'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-10 w-10 items-center justify-center rounded bg-slate-100 text-slate-600'>
                    <CubeIcon className='h-5 w-5' />
                  </div>
                  <div>
                    <h3 className='text-base font-semibold text-slate-900'>
                      {selected.name}
                    </h3>
                    <p className='mt-0.5 text-xs text-slate-500'>
                      {selected.objectCountLabel}
                    </p>
                  </div>
                </div>

                <div className='flex items-center gap-3 border-b border-slate-200 pb-3 text-xs text-slate-500'>
                  <span>{selected.dependentsLabel}</span>
                  <span>•</span>
                  <span>{selected.ontologyLabel}</span>
                </div>

                {selected.description ? (
                  <p className='text-sm text-slate-600'>
                    {selected.description}
                  </p>
                ) : (
                  <p className='text-sm text-slate-400'>
                    {t('No description', '无描述')}
                  </p>
                )}

                <div>
                  <p className='mb-3 text-xs font-semibold tracking-wide text-slate-500 uppercase'>
                    {t('Properties', '属性')} ({selected.properties.length})
                  </p>
                  <div className='max-h-[320px] space-y-1.5 overflow-y-auto'>
                    {selected.properties.map((p) => (
                      <div
                        key={p.id}
                        className='flex items-center justify-between rounded border border-slate-200 bg-white px-3 py-2.5 text-sm transition-colors hover:bg-slate-50'
                      >
                        <div className='flex min-w-0 flex-1 items-center gap-2.5'>
                          <WizardPropertyIcon type={p.type} />
                          <p className='truncate font-medium text-slate-900'>
                            {p.name}
                          </p>
                        </div>
                        {p.badge && (
                          <span
                            className={`ml-3 shrink-0 rounded px-2 py-0.5 text-xs font-medium ${
                              p.badge === 'Primary key'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {p.badge === 'Primary key'
                              ? t('Primary key', '主键')
                              : t('Title', '标题')}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className='flex h-full flex-col items-center justify-center p-8 text-center'>
                <CubeIcon className='mb-3 h-16 w-16 text-slate-200' />
                <p className='text-sm text-slate-400'>
                  {t(
                    'Select an object type to view details',
                    '选择对象类型查看详情'
                  )}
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
