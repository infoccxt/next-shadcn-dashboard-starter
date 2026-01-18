'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import {
  sourceTypes,
  sourceTypeCategories,
  type SourceTypeCategory,
  useNewSourceWizard
} from './_wizard';

export default function SelectSourceTypePage() {
  const { t } = useI18n();
  const { state, setState } = useNewSourceWizard();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<
    SourceTypeCategory | 'all'
  >('databases');

  // Helper function to translate category labels
  const translateCategory = (label: string) => {
    const categoryMap: Record<string, string> = {
      'Cloud Storage & Files': '云存储 & 文件',
      'Databases & Warehouses': '数据库 & 数据仓库',
      'Enterprise Apps / SaaS': '企业应用 / SaaS',
      'Industrial & IoT': '工业 & 物联网',
      'Developer Protocols': '开发者协议'
    };
    return categoryMap[label] || label;
  };

  const filtered = useMemo(() => {
    let result = sourceTypes;

    // Filter by category (default to databases, skip "all" logic)
    if (activeCategory !== 'databases') {
      result = result.filter(
        (sourceType) => sourceType.category === activeCategory
      );
    }

    // Filter by search query
    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (sourceType) =>
          sourceType.title.toLowerCase().includes(q) ||
          sourceType.subtitle.toLowerCase().includes(q)
      );
    }

    return result;
  }, [query, activeCategory]);

  return (
    <div className='mx-auto max-w-5xl'>
      <div className='text-sm font-semibold text-slate-900'>
        {t('Select source type', '选择数据源类型')}
      </div>

      <div className='mt-3 border border-slate-200 bg-slate-50 p-4'>
        <div className='text-sm font-semibold text-slate-900'>
          {t('Explore example data sources', '浏览示例数据源')}
        </div>
        <div className='mt-1 text-xs text-slate-600'>
          {t(
            'New to Data Connection? Learn what to do with Data Connection using an example data source.',
            '初次使用数据连接？通过示例数据源了解如何使用数据连接。'
          )}
        </div>
        <button className='mt-3 border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'>
          {t('Explore examples →', '浏览示例 →')}
        </button>
      </div>

      {/* Search */}
      <div className='mt-6 flex items-center justify-between gap-4'>
        <div className='text-xs font-semibold text-slate-700'>
          {t('Sources', '数据源')}
        </div>
        <div className='flex max-w-md flex-1 items-center gap-2 border border-slate-300 bg-white px-3 py-2 text-sm'>
          <MagnifyingGlassIcon className='h-4 w-4 shrink-0 text-slate-400' />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Search for source...', '搜索数据源...')}
            className='w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400'
          />
        </div>
      </div>

      {/* Category Tabs */}
      {!query && (
        <div className='mt-4 flex gap-1 overflow-x-auto border-b border-slate-200'>
          {sourceTypeCategories.map((category) => {
            const isDatabases = category.id === 'databases';
            return (
              <button
                key={category.id}
                onClick={() => isDatabases && setActiveCategory(category.id)}
                disabled={!isDatabases}
                className={`border-b-2 px-4 pb-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  activeCategory === category.id
                    ? 'border-brand text-slate-900'
                    : isDatabases
                      ? 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-700'
                      : 'cursor-not-allowed border-transparent text-slate-400'
                }`}
              >
                {t(category.label, translateCategory(category.label))}
              </button>
            );
          })}
        </div>
      )}

      {/* Source Grid */}
      <div className='mt-4'>
        {query ? (
          <div className='grid gap-4 md:grid-cols-3 lg:grid-cols-4'>
            {filtered.map((sourceType) => {
              const isSelected = state.sourceTypeId === sourceType.id;
              const isDisabled = sourceType.disabled;
              return (
                <button
                  key={sourceType.id}
                  type='button'
                  onClick={() =>
                    !isDisabled &&
                    setState((s) => ({ ...s, sourceTypeId: sourceType.id }))
                  }
                  disabled={isDisabled}
                  className={`border p-3 text-left transition-colors ${
                    isSelected
                      ? 'border-brand bg-blue-50'
                      : isDisabled
                        ? 'cursor-not-allowed border-slate-200 bg-slate-50 opacity-60'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className='flex items-start justify-between gap-2'>
                    <div
                      className={`text-xs font-semibold ${isDisabled ? 'text-slate-500' : 'text-slate-900'}`}
                    >
                      {sourceType.title}
                    </div>
                    {sourceType.subtitle && (
                      <span className='bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600'>
                        {sourceType.subtitle}
                      </span>
                    )}
                  </div>
                  <div className='mt-2 flex flex-wrap gap-2 text-[10px] text-slate-500'>
                    <span className='bg-slate-100 px-2 py-0.5'>
                      {t('Batch syncs', '批量同步任务')}
                    </span>
                    <span className='bg-slate-100 px-2 py-0.5'>
                      {t('Use in code', '代码中使用')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className='grid gap-4 md:grid-cols-3 lg:grid-cols-4'>
            {filtered.map((sourceType) => {
              const isSelected = state.sourceTypeId === sourceType.id;
              const isDisabled = sourceType.disabled;
              return (
                <button
                  key={sourceType.id}
                  type='button'
                  onClick={() =>
                    !isDisabled &&
                    setState((s) => ({ ...s, sourceTypeId: sourceType.id }))
                  }
                  disabled={isDisabled}
                  className={`border p-3 text-left transition-colors ${
                    isSelected
                      ? 'border-brand bg-blue-50'
                      : isDisabled
                        ? 'cursor-not-allowed border-slate-200 bg-slate-50 opacity-60'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className='flex items-start justify-between gap-2'>
                    <div
                      className={`text-xs font-semibold ${isDisabled ? 'text-slate-500' : 'text-slate-900'}`}
                    >
                      {sourceType.title}
                    </div>
                    {sourceType.subtitle && (
                      <span className='bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600'>
                        {sourceType.subtitle}
                      </span>
                    )}
                  </div>
                  <div className='mt-2 flex flex-wrap gap-2 text-[10px] text-slate-500'>
                    <span className='bg-slate-100 px-2 py-0.5'>
                      {t('Batch syncs', '批量同步任务')}
                    </span>
                    <span className='bg-slate-100 px-2 py-0.5'>
                      {t('Use in code', '代码中使用')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filtered.length === 0 && (
        <div className='mt-8 border border-slate-200 bg-slate-50 p-8 text-center'>
          <div className='text-sm font-medium text-slate-700'>
            {t('No sources found', '未找到数据源')}
          </div>
          <div className='mt-1 text-xs text-slate-500'>
            {t(
              'Try adjusting your search or filter criteria',
              '请调整搜索或筛选条件'
            )}
          </div>
        </div>
      )}

      <div className='mt-8 flex items-center justify-between'>
        <div className='text-xs text-slate-500'>
          {t('Select a connector type to continue.', '选择连接器类型以继续。')}
        </div>
        <Link
          href='/app/projects/data-connection/new-source/overview'
          className='bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-blue-600'
        >
          {t('Continue →', '继续 →')}
        </Link>
      </div>
    </div>
  );
}
