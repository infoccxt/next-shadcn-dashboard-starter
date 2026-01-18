'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronUpDownIcon } from '@heroicons/react/24/outline';
import { Package, Layers, Database, Boxes } from 'lucide-react';
import { ExplorerSearchBar } from '../../../features/object-explorer/ui/components/ExplorerSearchBar';
import { useI18n } from '@/components/layout/LanguageProvider';
import {
  discoverObjectTypeRows,
  explorerObjectTypes,
  explorerOntologyGroups,
  relevantCards
} from '../../../features/object-explorer/lib/mock-data';
import type { ExplorerScope } from '../../../features/object-explorer/lib/types';

// Tabs will be translated in component
const tabs = ['Recents', 'Favorites', 'Your explorations and lists'] as const;
type TabKey = (typeof tabs)[number];

type SortKey = 'name' | 'applications' | 'activeUsers' | 'objects';
type SortOrder = 'asc' | 'desc';

export default function ObjectExplorerPage() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<TabKey>('Recents');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [ontologyFilter, setOntologyFilter] = useState<string>('');

  const filteredRows = useMemo(() => {
    const sorted = [...discoverObjectTypeRows].sort((a, b) => {
      const factor = sortOrder === 'asc' ? 1 : -1;
      if (sortKey === 'name') {
        return a.name.localeCompare(b.name) * factor;
      }
      if (sortKey === 'applications') {
        return a.applications.localeCompare(b.applications) * factor;
      }
      if (sortKey === 'activeUsers') {
        return (a.activeUsers - b.activeUsers) * factor;
      }
      return (a.objects - b.objects) * factor;
    });
    return sorted;
  }, [sortKey, sortOrder]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  return (
    <div className='page-body mx-auto max-w-[1180px]'>
      <header className='page-header pt-2'>
        <h1 className='page-title text-center'>
          {t('Welcome to Object Explorer', '欢迎使用对象探索')}
        </h1>
        <p className='page-subtitle text-center'>
          {t(
            'Search and explore objects across your enterprise ontology.',
            '在企业本体中搜索和浏览对象。'
          )}
        </p>
        <div className='mx-auto w-full max-w-[640px]'>
          <ExplorerSearchBar
            groups={explorerOntologyGroups}
            objectTypes={explorerObjectTypes}
            showInlineSuggestion
            onSubmitHref={(scope: ExplorerScope, term: string) => {
              const scopeParam =
                scope.kind === 'all'
                  ? 'all'
                  : scope.kind === 'group'
                    ? `group:${scope.groupId}`
                    : `type:${scope.objectTypeId}`;
              return `/app/object-explorer/results?scope=${encodeURIComponent(
                scopeParam
              )}&q=${encodeURIComponent(term)}`;
            }}
          />
        </div>
      </header>

      <div className='border-b border-slate-200' />

      <section className='space-y-3'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <p className='text-sm font-semibold text-slate-800'>
            {t('Relevant to you', '与你相关')}
          </p>
          <div className='flex items-center gap-2'>
            {tabs.map((tab) => (
              <button
                key={tab}
                type='button'
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-3 py-2 text-xs font-medium ${
                  activeTab === tab
                    ? 'border-brand/20 bg-brand/10 text-brand border'
                    : 'border border-slate-200 bg-white text-slate-600'
                }`}
              >
                {t(
                  tab,
                  tab === 'Recents'
                    ? '最近'
                    : tab === 'Favorites'
                      ? '收藏'
                      : '你的探索和列表'
                )}
              </button>
            ))}
          </div>
        </div>

        <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {relevantCards.map((card, index) => {
            const iconVariants = [
              {
                Icon: Package,
                gradient: 'from-blue-500/10 to-indigo-500/10',
                iconColor: 'text-blue-600',
                ringColor: 'ring-blue-500/20'
              },
              {
                Icon: Layers,
                gradient: 'from-emerald-500/10 to-teal-500/10',
                iconColor: 'text-emerald-600',
                ringColor: 'ring-emerald-500/20'
              },
              {
                Icon: Database,
                gradient: 'from-amber-500/10 to-orange-500/10',
                iconColor: 'text-amber-600',
                ringColor: 'ring-amber-500/20'
              },
              {
                Icon: Boxes,
                gradient: 'from-purple-500/10 to-pink-500/10',
                iconColor: 'text-purple-600',
                ringColor: 'ring-purple-500/20'
              }
            ];
            const variant = iconVariants[index % iconVariants.length];
            const { Icon } = variant;

            return (
              <div
                key={card.id}
                className='group relative flex min-h-[88px] items-start gap-3 rounded-xl border border-slate-200/60 bg-white p-4 shadow-sm transition-all hover:-translate-y-[1px] hover:border-slate-300/60 hover:shadow-md'
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${variant.gradient} ${variant.iconColor} ring-1 ${variant.ringColor} backdrop-blur-sm`}
                >
                  <Icon className='h-5 w-5' strokeWidth={2} />
                </div>
                <div className='min-w-0 flex-1'>
                  <div className='truncate text-sm font-medium text-slate-900'>
                    {card.title}
                  </div>
                  <div className='truncate text-xs text-slate-500'>
                    {card.subtitle}
                  </div>
                  <div className='truncate text-[11px] text-slate-500'>
                    {card.detail}
                  </div>
                </div>
                <Link
                  href={`/app/object-explorer/results?q=${encodeURIComponent(card.title)}`}
                  className='absolute inset-0'
                  aria-label={`Open ${card.title}`}
                />
              </div>
            );
          })}
        </div>

        <div className='flex items-center justify-center'>
          <button className='btn-ghost text-brand text-xs font-medium hover:underline'>
            {t('Show more', '显示更多')}
          </button>
        </div>
      </section>

      <section className='space-y-3 pb-6'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <div className='text-sm font-semibold text-slate-800'>
            {t('Discover your Ontology', '探索你的本体')}
          </div>
          <div className='flex flex-wrap items-center gap-2 text-xs'>
            <button className='border-brand/20 bg-brand/10 text-brand rounded-full border px-3 py-1 font-medium'>
              {t('Object type groups', '对象类型组')}
            </button>
            <button className='rounded-full bg-white px-3 py-1 font-medium text-slate-600 shadow-sm ring-1 ring-slate-200'>
              {t('Applications', '应用')}
            </button>
            <span className='ml-2 text-slate-500'>
              {t('All object types', '所有对象类型')}{' '}
              <span className='font-semibold'>254</span>
            </span>
          </div>
        </div>

        <div className='grid overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[320px_minmax(0,_1fr)]'>
          <div className='border-b border-slate-200 lg:border-r lg:border-b-0 lg:border-slate-200'>
            <div className='flex items-center gap-2 border-b border-slate-200 px-3 py-2'>
              <span className='text-slate-500'>⌕</span>
              <input
                value={ontologyFilter}
                onChange={(e) => setOntologyFilter(e.target.value)}
                placeholder={t(
                  'Search for object type groups...',
                  '搜索对象类型组...'
                )}
                className='w-full bg-transparent text-xs text-slate-900 outline-none'
              />
            </div>
            <div className='divide-y divide-slate-200 text-xs'>
              {explorerOntologyGroups
                .filter((g) =>
                  g.name
                    .toLowerCase()
                    .includes(ontologyFilter.toLowerCase().trim())
                )
                .map((g) => (
                  <div
                    key={g.id}
                    className='flex items-center justify-between px-3 py-2 hover:bg-slate-50'
                  >
                    <div className='flex items-center gap-2'>
                      <span className='inline-flex h-2.5 w-2.5 rounded-sm bg-emerald-500' />
                      <span className='text-slate-800'>{g.name}</span>
                    </div>
                    <span className='text-slate-500'>{g.count}</span>
                  </div>
                ))}
            </div>
          </div>

          <div className='overflow-x-auto'>
            <table className='min-w-full text-left text-xs text-slate-700'>
              <thead className='bg-slate-50 text-[11px] text-slate-500 uppercase'>
                <tr>
                  <SortableTh
                    label={t('Name', '名称')}
                    active={sortKey === 'name'}
                    order={sortOrder}
                    onClick={() => toggleSort('name')}
                  />
                  <SortableTh
                    label={t('Objects', '对象')}
                    active={sortKey === 'objects'}
                    order={sortOrder}
                    onClick={() => toggleSort('objects')}
                  />
                  <SortableTh
                    label={t('Applications', '应用')}
                    active={sortKey === 'applications'}
                    order={sortOrder}
                    onClick={() => toggleSort('applications')}
                  />
                  <SortableTh
                    label={t('Active users', '活跃用户')}
                    active={sortKey === 'activeUsers'}
                    order={sortOrder}
                    onClick={() => toggleSort('activeUsers')}
                  />
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={`border-t border-slate-200 ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                    }`}
                  >
                    <td className='px-4 py-3 font-medium text-slate-900'>
                      <Link
                        href={`/app/ontology-manager/object-types/${row.id}`}
                        className='text-brand cursor-pointer hover:underline'
                      >
                        {row.name}
                      </Link>
                    </td>
                    <td className='px-4 py-3 text-slate-700'>
                      {formatTableCount(row.objects)}
                    </td>
                    <td className='px-4 py-3 text-slate-700'>
                      {row.applications}
                    </td>
                    <td className='px-4 py-3 text-slate-700'>
                      {t('{count} users', '{count} 个用户').replace(
                        '{count}',
                        row.activeUsers.toString()
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className='text-brand flex items-center justify-center border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs'>
              {t('Show more', '显示更多')}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SortableTh({
  label,
  active,
  order,
  onClick
}: {
  label: string;
  active: boolean;
  order: SortOrder;
  onClick: () => void;
}) {
  return (
    <th
      scope='col'
      className='px-4 py-3 font-semibold select-none'
      onClick={onClick}
    >
      <div className='flex cursor-pointer items-center gap-1'>
        <span>{label}</span>
        <span className='text-[11px] text-slate-500'>
          {active ? (
            order === 'asc' ? (
              '▲'
            ) : (
              '▼'
            )
          ) : (
            <ChevronUpDownIcon className='inline h-4 w-4 align-middle' />
          )}
        </span>
      </div>
    </th>
  );
}

function formatTableCount(value: number) {
  if (value >= 1000) {
    if (value % 1000 === 0) return `${value / 1000}k`;
    const rounded = Math.round(value / 100) / 10;
    return `${rounded}k`;
  }
  return `${value}`;
}
