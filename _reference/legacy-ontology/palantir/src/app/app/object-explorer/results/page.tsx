'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { ExplorerSearchBar } from '../../../../features/object-explorer/ui/components/ExplorerSearchBar';
import {
  explorerObjectTypes,
  explorerOntologyGroups,
  objectDetailsById,
  objectSearchResults,
  objectTypeDetailsByName
} from '../../../../features/object-explorer/lib/mock-data';
import type { ExplorerScope } from '../../../../features/object-explorer/lib/types';

function decodeScope(raw: string | null): ExplorerScope {
  if (!raw) return { kind: 'all' };
  if (raw.startsWith('group:'))
    return { kind: 'group', groupId: raw.slice('group:'.length) };
  if (raw.startsWith('type:'))
    return { kind: 'objectType', objectTypeId: raw.slice('type:'.length) };
  return { kind: 'all' };
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

type HighlightPart = { value: string; match: boolean };

function highlightParts(text: string, query: string): HighlightPart[] {
  const terms = query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => escapeRegExp(t));
  if (!text || terms.length === 0) return [{ value: text, match: false }];
  const splitRegex = new RegExp(`(${terms.join('|')})`, 'ig');
  const matchRegex = new RegExp(`^(${terms.join('|')})$`, 'i');
  return text
    .split(splitRegex)
    .map((p) => ({ value: p, match: matchRegex.test(p) }));
}

function Highlight({ text, query }: { text: string; query: string }) {
  const parts = useMemo(() => highlightParts(text, query), [text, query]);
  return (
    <>
      {parts.map((p, idx) =>
        p.match ? (
          <mark
            key={idx}
            className='rounded-sm bg-yellow-100 px-0.5 text-inherit'
          >
            {p.value}
          </mark>
        ) : (
          <span key={idx}>{p.value}</span>
        )
      )}
    </>
  );
}

function subtitleLines(subtitle?: string) {
  if (!subtitle) return [];
  const normalized = subtitle.replaceAll(';', ' · ');
  return normalized
    .split(' · ')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(':');
      if (idx === -1) return { label: '', value: line };
      return {
        label: line.slice(0, idx).trim(),
        value: line.slice(idx + 1).trim()
      };
    });
}

function ObjectResultsInner() {
  const params = useSearchParams();
  const initialTerm = params.get('q') ?? 'Fresh air';
  const initialScope = decodeScope(params.get('scope'));
  const [term, setTerm] = useState(initialTerm);
  const initialSelectedType =
    initialScope.kind === 'objectType'
      ? (explorerObjectTypes.find((t) => t.id === initialScope.objectTypeId)
          ?.name ?? null)
      : null;
  const [selectedType, setSelectedType] = useState<string | null>(
    initialSelectedType
  );
  const [typeFilter, setTypeFilter] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    objectSearchResults[0]?.id ?? 'fresh-air-inc'
  );
  const [resultsMode, setResultsMode] = useState<'results' | 'byType'>(
    'results'
  );
  const [detailsTab, setDetailsTab] = useState<'details' | 'links' | 'type'>(
    'details'
  );
  const [propertyFilter, setPropertyFilter] = useState('');

  const termFiltered = useMemo(() => {
    const t = term.toLowerCase().trim();
    const byTerm = !t
      ? objectSearchResults
      : objectSearchResults.filter((r) => {
          if (r.name.toLowerCase().includes(t)) return true;
          return r.subtitle?.toLowerCase().includes(t) ?? false;
        });
    return byTerm;
  }, [term]);

  const filtered = useMemo(() => {
    if (!selectedType) return termFiltered;
    return termFiltered.filter((r) => r.type === selectedType);
  }, [selectedType, termFiltered]);

  const typeFacets = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of termFiltered)
      counts.set(r.type, (counts.get(r.type) ?? 0) + 1);
    return [...counts.entries()]
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count || a.type.localeCompare(b.type));
  }, [termFiltered]);

  const filteredTypeFacets = useMemo(() => {
    const q = typeFilter.toLowerCase().trim();
    if (!q) return typeFacets;
    return typeFacets.filter((t) => t.type.toLowerCase().includes(q));
  }, [typeFacets, typeFilter]);

  const selectedDetail = objectDetailsById[selectedId] ?? null;
  const selectedTypeDetail = selectedDetail
    ? (objectTypeDetailsByName[selectedDetail.type] ?? null)
    : null;
  const filteredProperties = useMemo(() => {
    const q = propertyFilter.toLowerCase().trim();
    const props = selectedDetail?.properties ?? [];
    if (!q) return props;
    return props.filter(
      (p) =>
        p.key.toLowerCase().includes(q) || p.value.toLowerCase().includes(q)
    );
  }, [propertyFilter, selectedDetail]);

  const objectTypeCount = typeFacets.length;

  return (
    <div className='space-y-3'>
      <header className='flex flex-wrap items-start justify-between gap-3'>
        <div className='w-full max-w-[660px]'>
          <ExplorerSearchBar
            variant='results'
            initialScope={initialScope}
            initialTerm={term}
            groups={explorerOntologyGroups}
            objectTypes={explorerObjectTypes}
            onSubmitHref={(scope, nextTerm) => {
              setTerm(nextTerm);
              const scopeParam =
                scope.kind === 'all'
                  ? 'all'
                  : scope.kind === 'group'
                    ? `group:${scope.groupId}`
                    : `type:${scope.objectTypeId}`;
              return `/app/object-explorer/results?scope=${encodeURIComponent(
                scopeParam
              )}&q=${encodeURIComponent(nextTerm)}`;
            }}
          />
        </div>

        <div className='flex items-center gap-2 rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-900 ring-1 ring-emerald-100'>
          <span className='rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold'>
            New
          </span>
          <span className='hidden sm:inline'>
            Introducing a new search results page. View object results
            individually or grouped by object type.
          </span>
        </div>
      </header>

      <div className='grid gap-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[280px_minmax(0,_1fr)_360px]'>
        <aside className='border-b border-slate-200 bg-white lg:border-r lg:border-b-0'>
          <div className='flex items-center gap-2 border-b border-slate-200 px-3 py-2 text-xs'>
            <button className='border-brand/20 bg-brand/10 text-brand rounded-full border px-3 py-1 font-medium'>
              Objects <span className='ml-1'>{157}</span>
            </button>
            <button className='rounded-full bg-white px-3 py-1 font-medium text-slate-600 ring-1 ring-slate-200'>
              Object types <span className='ml-1'>{objectTypeCount}</span>
            </button>
          </div>

          <div className='border-b border-slate-200 px-3 py-2'>
            <div className='text-xs font-semibold text-slate-700'>
              Filter results by type
            </div>
            <div className='mt-2 flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2'>
              <MagnifyingGlassIcon className='h-4 w-4 text-slate-500' />
              <input
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                placeholder='Search...'
                className='w-full bg-transparent text-xs text-slate-900 outline-none'
              />
            </div>
          </div>

          <div className='max-h-[720px] overflow-auto'>
            <button
              type='button'
              className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm hover:bg-slate-50 ${
                selectedType === null ? 'bg-brand/5' : ''
              }`}
              onClick={() => setSelectedType(null)}
            >
              <span className='min-w-0 truncate text-slate-700'>All</span>
              <span className='text-xs text-slate-500'>
                {termFiltered.length}
              </span>
            </button>
            {filteredTypeFacets.length === 0 ? (
              <div className='px-3 py-3 text-xs text-slate-500'>
                No object types.
              </div>
            ) : null}
            {filteredTypeFacets.map((t) => (
              <button
                key={t.type}
                type='button'
                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm hover:bg-slate-50 ${
                  selectedType === t.type ? 'bg-brand/5' : ''
                }`}
                onClick={() => setSelectedType(t.type)}
              >
                <span className='min-w-0 truncate text-slate-800'>
                  {t.type}
                </span>
                <span className='text-xs text-slate-500'>{t.count}</span>
              </button>
            ))}
          </div>
        </aside>

        <section className='border-b border-slate-200 bg-white lg:border-r lg:border-b-0'>
          <div className='flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3'>
            <div className='text-sm text-slate-600'>
              {157} objects matching “{initialTerm}”
            </div>
            <div className='flex items-center gap-2 text-xs'>
              <button
                type='button'
                className={`rounded-md px-2 py-1 ${
                  resultsMode === 'results'
                    ? 'bg-white font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
                onClick={() => setResultsMode('results')}
              >
                Results
              </button>
              <button
                type='button'
                className={`rounded-md px-2 py-1 ${
                  resultsMode === 'byType'
                    ? 'bg-white font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
                onClick={() => setResultsMode('byType')}
              >
                By type
              </button>
            </div>
          </div>

          <div className='divide-y divide-slate-200'>
            {filtered.map((r) => {
              const selected = r.id === selectedId;
              const lines = subtitleLines(r.subtitle);
              return (
                <div
                  key={r.id}
                  className={`group flex items-start justify-between gap-3 px-4 py-3 ${
                    selected ? 'bg-slate-100' : 'hover:bg-slate-50'
                  }`}
                >
                  <div
                    role='button'
                    tabIndex={0}
                    onClick={() => setSelectedId(r.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ')
                        setSelectedId(r.id);
                    }}
                    className='flex flex-1 cursor-pointer items-start gap-3 text-left'
                  >
                    <div className='mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-xs font-semibold text-teal-700 ring-1 ring-teal-200'>
                      ⧉
                    </div>
                    <div className='min-w-0 flex-1'>
                      <div className='flex items-center gap-2'>
                        <Link
                          href={`/app/object-explorer/objects/${r.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className='text-brand truncate text-sm font-semibold hover:underline'
                        >
                          <Highlight text={r.name} query={initialTerm} />
                        </Link>
                        {selected ? (
                          <span className='text-amber-500'>★</span>
                        ) : null}
                      </div>
                      <div className='mt-0.5 truncate text-xs text-slate-500'>
                        Object type:{' '}
                        <span className='text-slate-700'>{r.type}</span>
                      </div>
                      {lines.slice(0, 3).map((l) => (
                        <div
                          key={`${r.id}-${l.label}-${l.value}`}
                          className='truncate text-[11px] text-slate-500'
                        >
                          {l.label ? (
                            <>
                              {l.label}:{' '}
                              <span className='text-slate-700'>
                                <Highlight text={l.value} query={initialTerm} />
                              </span>
                            </>
                          ) : (
                            <Highlight text={l.value} query={initialTerm} />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <aside className='bg-white'>
          <div className='border-b border-slate-200 px-4 py-3'>
            <div className='flex items-start justify-between gap-3'>
              <div className='min-w-0'>
                <div className='truncate text-sm font-semibold text-slate-900'>
                  {selectedDetail?.name ?? 'Select an object'}
                </div>
                <div className='truncate text-xs text-slate-500'>
                  {selectedDetail?.type ?? '—'}
                </div>
              </div>
              {selectedDetail ? (
                <Link
                  href={`/app/object-explorer/objects/${selectedId}`}
                  className='text-brand text-xs font-medium hover:underline'
                >
                  Open
                </Link>
              ) : null}
            </div>
          </div>

          <div className='flex items-center gap-3 border-b border-slate-200 px-4 py-2 text-xs font-medium'>
            <button
              type='button'
              className={`pb-1 ${
                detailsTab === 'details'
                  ? 'border-brand text-brand border-b-2'
                  : 'text-slate-600'
              }`}
              onClick={() => setDetailsTab('details')}
            >
              Details
            </button>
            <button
              type='button'
              className={`pb-1 ${
                detailsTab === 'links'
                  ? 'border-brand text-brand border-b-2'
                  : 'text-slate-600'
              }`}
              onClick={() => setDetailsTab('links')}
            >
              Links
            </button>
            <button
              type='button'
              className={`pb-1 ${
                detailsTab === 'type'
                  ? 'border-brand text-brand border-b-2'
                  : 'text-slate-600'
              }`}
              onClick={() => setDetailsTab('type')}
            >
              Object type details
            </button>
            <span className='ml-auto text-slate-400'>⚙</span>
          </div>

          <div className='border-b border-slate-200 px-4 py-2'>
            <input
              value={propertyFilter}
              onChange={(e) => setPropertyFilter(e.target.value)}
              placeholder='Filter properties...'
              className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2'
            />
          </div>

          <div className='max-h-[720px] overflow-auto px-4 py-3'>
            {detailsTab === 'details' ? (
              selectedDetail ? (
                <div className='space-y-3 text-xs'>
                  {filteredProperties.map((p) => (
                    <div
                      key={p.key}
                      className='grid grid-cols-[120px_1fr] gap-3'
                    >
                      <div className='text-slate-500'>{p.key}</div>
                      <div className='text-slate-800'>
                        <Highlight
                          text={p.value}
                          query={propertyFilter || initialTerm}
                        />
                      </div>
                    </div>
                  ))}
                  {filteredProperties.length === 0 ? (
                    <div className='text-slate-500'>
                      No matching properties.
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className='text-xs text-slate-500'>
                  Click a result to preview details.
                </div>
              )
            ) : null}

            {detailsTab === 'links' ? (
              selectedDetail ? (
                <div className='space-y-3'>
                  {selectedDetail.linkTabs.map((tab) => (
                    <div key={tab.id}>
                      <div className='flex items-center justify-between border-b border-slate-200 pb-2 text-xs font-semibold text-slate-700'>
                        <span>{tab.objectTypeLabel}</span>
                        <span className='text-slate-500'>{tab.count}</span>
                      </div>
                      <div className='divide-y divide-slate-200 text-sm'>
                        {tab.items.slice(0, 5).map((item, idx) => (
                          <div
                            key={idx}
                            className='flex items-center gap-2 py-2'
                          >
                            <span className='inline-flex h-2.5 w-2.5 rounded-sm bg-teal-500' />
                            <span className='min-w-0 truncate text-slate-800'>
                              {String(item.title ?? item.name ?? '—')}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className='text-brand mt-2 text-xs hover:underline'>
                        Show more
                      </div>
                    </div>
                  ))}
                  {selectedDetail.linkTabs.length === 0 ? (
                    <div className='text-xs text-slate-500'>
                      No links available.
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className='text-xs text-slate-500'>
                  Select an object to preview links.
                </div>
              )
            ) : null}

            {detailsTab === 'type' ? (
              selectedTypeDetail ? (
                <div className='space-y-4 text-xs'>
                  <div>
                    <div className='flex items-center justify-between text-[11px] font-semibold text-slate-700'>
                      <span>Properties</span>
                      <span className='text-slate-500'>
                        {selectedTypeDetail.properties.length}
                      </span>
                    </div>
                    <div className='mt-2 divide-y divide-slate-200 rounded-lg border border-slate-200'>
                      {selectedTypeDetail.properties.map((prop) => (
                        <div
                          key={prop.name}
                          className='grid grid-cols-[140px_80px_1fr] gap-3 px-3 py-2'
                        >
                          <div className='font-medium text-slate-800'>
                            {prop.name}
                          </div>
                          <div className='text-slate-500'>{prop.type}</div>
                          <div className='text-slate-500'>
                            {prop.description ?? '—'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className='flex items-center justify-between text-[11px] font-semibold text-slate-700'>
                      <span>Sample objects</span>
                      <span className='text-slate-500'>
                        Showing {selectedTypeDetail.sampleObjects.length} of{' '}
                        {selectedTypeDetail.objectCount}
                      </span>
                    </div>
                    <div className='mt-2 overflow-x-auto rounded-lg border border-slate-200'>
                      <table className='min-w-full text-[11px] text-slate-700'>
                        <thead className='bg-slate-50 text-[10px] text-slate-500 uppercase'>
                          <tr>
                            {selectedTypeDetail.properties.map((prop) => (
                              <th
                                key={prop.name}
                                scope='col'
                                className='px-3 py-2 text-left font-semibold'
                              >
                                {prop.name}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className='divide-y divide-slate-200'>
                          {selectedTypeDetail.sampleObjects.map(
                            (row, rowIndex) => (
                              <tr key={rowIndex}>
                                {selectedTypeDetail.properties.map((prop) => (
                                  <td
                                    key={prop.name}
                                    className='px-3 py-2 text-slate-700'
                                  >
                                    {String(row[prop.name] ?? '—')}
                                  </td>
                                ))}
                              </tr>
                            )
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div className='text-xs text-slate-500'>
                  No object type details available.
                </div>
              )
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function ObjectResultsPage() {
  return (
    <Suspense
      fallback={
        <div className='rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm'>
          Loading results…
        </div>
      }
    >
      <ObjectResultsInner />
    </Suspense>
  );
}
