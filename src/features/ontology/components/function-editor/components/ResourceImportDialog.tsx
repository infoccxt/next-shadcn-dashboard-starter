'use client';

import { useState, useMemo } from 'react';
import { CheckCircle2, Plus, Search } from 'lucide-react';
import { useI18n } from '@/components/shared/i18n-provider';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { mockObjectTypes } from '@/mocks/ontology/object-types';

interface ResourceImportDialogProps {
  open: boolean;
  onClose: () => void;
  selectedImports: Record<string, boolean>;
  onToggleImport: (name: string) => void;
}

const AVAILABLE_RESOURCES = mockObjectTypes.map((ot) => ({
  id: ot.id,
  name: ot.name,
  apiName: ot.apiName,
  description: ot.description,
  rid: ot.rid
}));

export function ResourceImportDialog({
  open,
  onClose,
  selectedImports,
  onToggleImport
}: ResourceImportDialogProps) {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'all' | 'object-types'>('all');

  const filteredResources = useMemo(() => {
    const query = search.toLowerCase().trim();
    if (!query) return AVAILABLE_RESOURCES;
    return AVAILABLE_RESOURCES.filter(
      (r) =>
        r.name.toLowerCase().includes(query) ||
        r.apiName.toLowerCase().includes(query) ||
        r.description?.toLowerCase().includes(query)
    );
  }, [search]);

  const selectedCount = Object.values(selectedImports).filter(Boolean).length;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='sm:max-w-3xl'>
        <DialogHeader>
          <DialogTitle>
            {t('Add or remove imports', '添加或移除导入')}
          </DialogTitle>
          <DialogDescription>
            {t(
              'Select Ontology / Object Types to import',
              '选择 Ontology / Object Types，并保存到仓库的 Resource imports。'
            )}
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-3'>
          <div className='relative'>
            <Search className='pointer-events-none absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-slate-400' />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('Search...', '搜索...')}
              className='w-full rounded-md border border-slate-300 bg-white py-2 pr-16 pl-7 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
            />
            {search && (
              <button
                className='absolute top-1/2 right-2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-slate-700'
                onClick={() => setSearch('')}
                type='button'
              >
                {t('Clear', '清除')}
              </button>
            )}
          </div>

          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={() => setTab('all')}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                tab === 'all'
                  ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-200 ring-inset'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t('All', '全部')}
            </button>
            <button
              type='button'
              onClick={() => setTab('object-types')}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                tab === 'object-types'
                  ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-200 ring-inset'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t('Object Types', '对象类型')}
            </button>
          </div>

          <div className='max-h-96 space-y-2 overflow-y-auto'>
            <p className='text-xs font-semibold tracking-wide text-slate-500 uppercase'>
              {t('Available resources', '可用资源')}
            </p>
            {filteredResources.map((resource) => {
              const active = !!selectedImports[resource.apiName];
              return (
                <div
                  key={resource.id}
                  className='flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2'
                >
                  <div className='flex min-w-0 flex-1 items-center gap-3'>
                    <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded bg-slate-100 text-xs font-semibold text-slate-700'>
                      OT
                    </div>
                    <div className='min-w-0 flex-1'>
                      <div className='flex items-center gap-2'>
                        <p className='truncate text-sm font-semibold text-slate-900'>
                          {resource.name}
                        </p>
                        <p className='shrink-0 font-mono text-xs text-slate-500'>
                          {resource.apiName}
                        </p>
                      </div>
                      <p className='truncate text-xs text-slate-500'>
                        {resource.description || 'Object Type'}
                      </p>
                    </div>
                  </div>
                  <button
                    type='button'
                    onClick={() => onToggleImport(resource.apiName)}
                    className={`ml-2 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                      active
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                    aria-label={
                      active
                        ? t('Remove import', '移除导入')
                        : t('Add import', '添加导入')
                    }
                  >
                    {active ? (
                      <CheckCircle2 className='h-4 w-4' />
                    ) : (
                      <Plus className='h-4 w-4' />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <DialogFooter>
          <div className='flex w-full items-center justify-between'>
            <div className='text-sm text-slate-600'>
              {t('Selected', '已选择')} {selectedCount}{' '}
              {t('resources', '个资源')}
            </div>
            <div className='flex items-center gap-2'>
              <Button variant='outline' onClick={onClose}>
                {t('Close', '关闭')}
              </Button>
              <Button onClick={onClose}>{t('Save', '保存')}</Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
