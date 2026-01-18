'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowPathIcon,
  EllipsisHorizontalIcon,
  ArrowTopRightOnSquareIcon,
  ChevronRightIcon,
  MapIcon,
  ChartBarIcon,
  LinkIcon
} from '@heroicons/react/24/outline';
import {
  objectDetailsById,
  objectSearchResults
} from '../../../../../features/object-explorer/lib/mock-data';
import type { ObjectDetail } from '../../../../../features/object-explorer/lib/types';

const baseTabs = ['Overview', 'Properties'] as const;

export default function ObjectDetailPage() {
  const params = useParams();
  const objectId = Array.isArray(params.id) ? params.id[0] : params.id;
  const detail = useMemo<ObjectDetail>(() => {
    if (objectId && objectDetailsById[objectId])
      return objectDetailsById[objectId];
    const result = objectSearchResults.find((r) => r.id === objectId);
    return {
      id: objectId ?? 'unknown',
      name: result?.name ?? 'Unknown object',
      type: result?.type ?? '—',
      properties: [{ key: 'Id', value: objectId ?? '—' }],
      linkTabs: []
    };
  }, [objectId]);

  const tabs = useMemo(() => {
    return [...baseTabs, ...detail.linkTabs.map((t) => t.label)];
  }, [detail.linkTabs]);

  const [activeTab, setActiveTab] = useState<string>('Overview');

  useEffect(() => {
    setActiveTab('Overview');
  }, [detail.id]);

  return (
    <div className='space-y-0'>
      <header className='flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3'>
        <div className='flex items-start gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded bg-teal-50 text-sm font-semibold text-teal-700 ring-1 ring-teal-200'>
            ⧉
          </div>
          <div className='min-w-0'>
            <div className='flex items-center gap-2'>
              <div className='truncate text-sm font-semibold text-slate-900'>
                {detail.name}
              </div>
              {detail.star ? (
                <span className='text-amber-500' title='Favorite'>
                  ★
                </span>
              ) : null}
            </div>
            <div className='mt-0.5 truncate text-xs text-slate-500'>
              {detail.type}
            </div>
          </div>
        </div>

        <div className='flex items-center gap-2'>
          <button
            className='rounded-md p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            title='Refresh'
          >
            <ArrowPathIcon className='h-5 w-5' />
          </button>
          <button
            className='rounded-md p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            title='More'
          >
            <EllipsisHorizontalIcon className='h-5 w-5' />
          </button>
        </div>
      </header>

      <nav className='flex items-center gap-6 border-b border-slate-200 bg-white px-4'>
        {tabs.map((t) => (
          <button
            key={t}
            type='button'
            onClick={() => setActiveTab(t)}
            className={`-mb-px border-b-2 py-3 text-sm ${
              t === activeTab
                ? 'border-brand text-brand font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t}
          </button>
        ))}
      </nav>

      <section className='bg-slate-50 px-4 py-4'>
        {activeTab === 'Overview' ? <OverviewTab detail={detail} /> : null}
        {activeTab === 'Properties' ? <PropertiesTab detail={detail} /> : null}

        {activeTab !== 'Overview' && activeTab !== 'Properties' ? (
          <LinkedTabView detail={detail} activeLabel={activeTab} />
        ) : null}
      </section>
    </div>
  );
}

function OverviewTab({ detail }: { detail: ObjectDetail }) {
  const iata = detail.properties.find((p) => p.key === 'IATA')?.value ?? '—';
  const worldArea =
    detail.summary?.find((s) => s.label === 'World Area')?.value ??
    detail.properties.find((p) => p.key === 'World Area Code Description')
      ?.value ??
    '—';

  return (
    <div className='space-y-4'>
      <div className='grid gap-3 md:grid-cols-[1fr_220px]'>
        <div className='border border-slate-200 bg-white px-4 py-4'>
          <div className='text-xs text-slate-500'>Carrier Name</div>
          <div className='mt-1 text-2xl font-semibold text-slate-900'>
            {detail.name}
          </div>
        </div>
        <div className='border border-slate-200 bg-white px-4 py-4'>
          <div className='text-xs text-slate-500'>IATA</div>
          <div className='mt-1 text-2xl font-semibold text-slate-900'>
            {iata}
          </div>
        </div>
      </div>

      <div className='border border-slate-200 bg-white px-4 py-4'>
        <div className='text-xs text-slate-500'>World Area</div>
        <div className='mt-1 text-2xl font-semibold text-slate-900'>
          {worldArea}
        </div>
      </div>

      <div className='border border-slate-200 bg-white'>
        <div className='flex items-center gap-2 border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800'>
          <MapIcon className='h-4 w-4 text-slate-500' />
          Service Area - Airports
        </div>
        <div className='h-[420px] bg-slate-100' />
      </div>

      <div className='border border-slate-200 bg-white'>
        <div className='flex items-center gap-2 border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800'>
          <ChartBarIcon className='h-4 w-4 text-slate-500' />
          Aircraft Fleet by Manufacturer & Model
        </div>
        <div className='h-[260px] bg-gradient-to-r from-pink-500 to-blue-500 opacity-80' />
      </div>

      <div className='border border-slate-200 bg-white'>
        <div className='flex items-center gap-2 border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800'>
          <LinkIcon className='h-4 w-4 text-slate-500' />
          Links
        </div>

        <div className='space-y-4 p-4'>
          {detail.linkTabs.map((tab) => (
            <LinkGroup key={tab.id} tab={tab} />
          ))}
        </div>
      </div>
    </div>
  );
}

function LinkGroup({ tab }: { tab: ObjectDetail['linkTabs'][number] }) {
  const visible = tab.items.slice(0, 5);
  return (
    <div>
      <div className='flex items-center justify-between pb-2 text-xs font-semibold text-slate-600'>
        <div className='flex items-center gap-2'>
          <span className='inline-flex h-4 w-4 items-center justify-center rounded bg-teal-50 text-[10px] text-teal-700 ring-1 ring-teal-200'>
            ⧉
          </span>
          <span>{tab.objectTypeLabel}</span>
        </div>
        <span className='text-slate-500'>{tab.count}</span>
      </div>

      <div className='divide-y divide-slate-200 rounded border border-slate-200'>
        {visible.map((item, idx) => {
          const title = String(item.title ?? item.name ?? '—');
          return (
            <div
              key={idx}
              className='group flex items-center justify-between px-3 py-2 text-sm hover:bg-slate-50'
            >
              <div className='flex min-w-0 items-center gap-2'>
                <ChevronRightIcon className='h-4 w-4 flex-none text-slate-400' />
                <Link
                  href={`/app/object-explorer/objects/${encodeURIComponent(title)}`}
                  className='min-w-0 truncate text-slate-800 hover:underline'
                >
                  {title}
                </Link>
              </div>
              <Link
                href={`/app/object-explorer/objects/${encodeURIComponent(title)}`}
                className='ml-3 inline-flex h-8 w-8 flex-none items-center justify-center rounded text-slate-500 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-white hover:text-slate-700'
                title='Open object view'
              >
                <ArrowTopRightOnSquareIcon className='h-4 w-4' />
              </Link>
            </div>
          );
        })}
      </div>

      <div className='mt-2 flex items-center gap-2 text-xs text-slate-500'>
        <span>
          Viewing {visible.length} of {tab.count}
        </span>
        <button className='text-brand hover:underline'>Show more</button>
      </div>
    </div>
  );
}

function PropertiesTab({ detail }: { detail: ObjectDetail }) {
  const linkKeys = new Set(['IATA', 'ICAO']);
  return (
    <div className='border border-slate-200 bg-white px-6 py-5'>
      <div className='grid grid-cols-[240px_1fr] gap-x-10 gap-y-3 text-sm'>
        {detail.properties.map((p) => {
          const isNoValue = p.value.toLowerCase() === 'no value';
          const keyEl = linkKeys.has(p.key) ? (
            <button
              type='button'
              className='text-left text-slate-600 underline decoration-slate-400 underline-offset-2 hover:text-slate-900'
            >
              {p.key}
            </button>
          ) : (
            <div className='text-slate-600'>{p.key}</div>
          );
          return (
            <div key={p.key} className='contents'>
              {keyEl}
              <div
                className={
                  isNoValue ? 'text-slate-400 italic' : 'text-slate-900'
                }
              >
                {p.value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LinkedTabView({
  detail,
  activeLabel
}: {
  detail: ObjectDetail;
  activeLabel: string;
}) {
  const tab = detail.linkTabs.find((t) => t.label === activeLabel) ?? null;
  if (!tab) {
    return (
      <div className='border border-slate-200 bg-white p-4 text-sm text-slate-500'>
        No data.
      </div>
    );
  }
  if (tab.view === 'list') {
    return <LinkedListTab tab={tab} />;
  }
  return <LinkedTableTab tab={tab} />;
}

function LinkedListTab({ tab }: { tab: ObjectDetail['linkTabs'][number] }) {
  const visible = tab.items.slice(0, 5);
  return (
    <div className='border border-slate-200 bg-white'>
      <div className='flex items-center gap-2 border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800'>
        <span className='inline-flex h-5 w-5 items-center justify-center rounded bg-teal-50 text-xs text-teal-700 ring-1 ring-teal-200'>
          ⧉
        </span>
        <span>{tab.objectTypeLabel}</span>
        <span className='text-xs font-medium text-slate-500'>{tab.count}</span>
      </div>

      <div className='divide-y divide-slate-200'>
        {visible.map((item, idx) => {
          const title = String(item.title ?? item.name ?? '—');
          return (
            <div
              key={idx}
              className='group flex items-center justify-between px-4 py-2 text-sm hover:bg-slate-50'
            >
              <div className='flex min-w-0 items-center gap-2'>
                <ChevronRightIcon className='h-4 w-4 flex-none text-slate-400' />
                <Link
                  href={`/app/object-explorer/objects/${encodeURIComponent(title)}`}
                  className='min-w-0 truncate text-slate-800 hover:underline'
                >
                  {title}
                </Link>
              </div>
              <Link
                href={`/app/object-explorer/objects/${encodeURIComponent(title)}`}
                className='inline-flex h-8 w-8 items-center justify-center rounded text-slate-500 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-slate-100 hover:text-slate-700'
                title='Open object view'
              >
                <ArrowTopRightOnSquareIcon className='h-4 w-4' />
              </Link>
            </div>
          );
        })}
      </div>

      <div className='px-4 py-3 text-xs text-slate-500'>
        Viewing {visible.length} of {tab.count}{' '}
        <button className='text-brand ml-2 hover:underline'>Show more</button>
      </div>
    </div>
  );
}

function LinkedTableTab({ tab }: { tab: ObjectDetail['linkTabs'][number] }) {
  return (
    <div className='overflow-hidden border border-slate-200 bg-white'>
      <div className='overflow-x-auto'>
        <table className='min-w-full text-left text-xs text-slate-700'>
          <thead className='bg-slate-50 text-[11px] text-slate-500 uppercase'>
            <tr>
              {tab.columns.map((c) => (
                <th key={c.key} scope='col' className='px-4 py-3 font-semibold'>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tab.items.map((item, idx) => (
              <tr
                key={idx}
                className='border-t border-slate-200 bg-white hover:bg-slate-50'
              >
                {tab.columns.map((c) => {
                  if (c.key === '__icon') {
                    return (
                      <td key={c.key} className='w-10 px-4 py-2'>
                        <span className='inline-flex h-6 w-6 items-center justify-center rounded bg-teal-50 text-[10px] font-semibold text-teal-700 ring-1 ring-teal-200'>
                          ⧉
                        </span>
                      </td>
                    );
                  }
                  const value = String(item[c.key] ?? '—');
                  const isTitle = c.key === 'title';
                  return (
                    <td
                      key={c.key}
                      className='px-4 py-2 whitespace-nowrap text-slate-800'
                    >
                      {isTitle ? (
                        <Link
                          href={`/app/object-explorer/objects/${encodeURIComponent(value)}`}
                          className='text-brand hover:underline'
                        >
                          {value}
                        </Link>
                      ) : (
                        value
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className='border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-500'>
        <span className='inline-flex items-center gap-2'>
          <span className='inline-flex h-6 w-6 items-center justify-center rounded bg-teal-50 text-[10px] font-semibold text-teal-700 ring-1 ring-teal-200'>
            ⧉
          </span>
          {tab.objectTypeLabel}{' '}
          <span className='rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600'>
            {tab.count}
          </span>
        </span>
      </div>
    </div>
  );
}
