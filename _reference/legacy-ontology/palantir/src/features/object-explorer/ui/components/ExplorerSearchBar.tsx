'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import type { ExplorerScope, ObjectType, OntologyGroup } from '../../lib/types';
import { useI18n } from '@/components/layout/LanguageProvider';

type ExplorerSearchBarProps = {
  initialScope?: ExplorerScope;
  initialTerm?: string;
  groups: OntologyGroup[];
  objectTypes: ObjectType[];
  onSubmitHref: (scope: ExplorerScope, term: string) => string;
  showInlineSuggestion?: boolean;
  variant?: 'landing' | 'results';
};

export function ExplorerSearchBar({
  initialScope = { kind: 'all' },
  initialTerm = '',
  groups,
  objectTypes,
  onSubmitHref,
  showInlineSuggestion = false,
  variant = 'landing'
}: ExplorerSearchBarProps) {
  const { t } = useI18n();
  const router = useRouter();
  const [scope, setScope] = useState<ExplorerScope>(initialScope);
  const [term, setTerm] = useState(initialTerm);

  const [scopeOpen, setScopeOpen] = useState(false);
  const [scopeTab, setScopeTab] = useState<'groups' | 'types'>('groups');
  const [scopeFilter, setScopeFilter] = useState('');

  const [termFocused, setTermFocused] = useState(false);

  const scopeRef = useRef<HTMLDivElement | null>(null);
  const termRef = useRef<HTMLInputElement | null>(null);

  const scopeLabel = (
    scope: ExplorerScope,
    groups: OntologyGroup[],
    types: ObjectType[]
  ) => {
    if (scope.kind === 'all') return t('All object types', '所有对象类型');
    if (scope.kind === 'group') {
      return (
        groups.find((g) => g.id === scope.groupId)?.name ??
        t('1 group', '1 个分组')
      );
    }
    return (
      types.find((type) => type.id === scope.objectTypeId)?.name ??
      t('1 object type', '1 个对象类型')
    );
  };

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (scopeRef.current?.contains(target)) return;
      setScopeOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const filteredGroups = useMemo(() => {
    const q = scopeFilter.toLowerCase().trim();
    if (!q) return groups;
    return groups.filter((g) => g.name.toLowerCase().includes(q));
  }, [groups, scopeFilter]);

  const filteredTypes = useMemo(() => {
    const q = scopeFilter.toLowerCase().trim();
    if (!q) return objectTypes;
    return objectTypes.filter((t) => t.name.toLowerCase().includes(q));
  }, [objectTypes, scopeFilter]);

  const submit = () => {
    router.push(onSubmitHref(scope, term));
    setScopeOpen(false);
    termRef.current?.blur();
  };

  const isLanding = variant === 'landing';

  return (
    <div className='relative w-full'>
      <div
        className={`flex w-full items-center overflow-visible border border-slate-200 bg-white shadow-sm ${
          isLanding ? 'h-14 rounded-full' : 'h-12 rounded-xl'
        }`}
      >
        <div
          className={`relative flex h-full flex-none items-center ${isLanding ? 'w-[260px] px-5' : 'w-[220px] px-4'}`}
          ref={scopeRef}
        >
          <button
            type='button'
            className='flex w-full flex-col justify-center text-left leading-tight'
            onClick={() => setScopeOpen((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setScopeOpen(false);
            }}
            aria-haspopup='dialog'
            aria-expanded={scopeOpen}
          >
            <div className='text-[11px] font-medium text-slate-500'>
              {t('Search across', '搜索范围')}
            </div>
            <div className='mt-0.5 flex items-center justify-between gap-3 text-sm font-medium text-slate-900'>
              <span className='truncate'>
                {scopeLabel(scope, groups, objectTypes)}
              </span>
              <span className='text-slate-500'>▾</span>
            </div>
          </button>

          {scopeOpen ? (
            <div
              className='absolute top-[calc(100%+8px)] left-3 z-50 w-[360px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg'
              onPointerDown={(e) => e.stopPropagation()}
            >
              <div className='flex items-center gap-4 border-b border-slate-200 px-4 pt-3 text-xs font-medium'>
                <button
                  type='button'
                  className={`pb-2 ${
                    scopeTab === 'groups'
                      ? 'border-brand text-brand border-b-2'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                  onClick={() => setScopeTab('groups')}
                >
                  {t('Groups', '分组')}
                </button>
                <button
                  type='button'
                  className={`pb-2 ${
                    scopeTab === 'types'
                      ? 'border-brand text-brand border-b-2'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                  onClick={() => setScopeTab('types')}
                >
                  {t('Object types', '对象类型')}
                </button>
              </div>

              <div className='border-b border-slate-200 px-4 py-3'>
                <input
                  value={scopeFilter}
                  onChange={(e) => setScopeFilter(e.target.value)}
                  placeholder={
                    scopeTab === 'groups'
                      ? t('Search for groups...', '搜索分组...')
                      : t('Search for object types...', '搜索对象类型...')
                  }
                  className='w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:bg-white'
                />
              </div>

              <div className='max-h-72 overflow-auto py-1 text-sm'>
                <button
                  type='button'
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2 text-left hover:bg-slate-50 ${
                    scope.kind === 'all' ? 'bg-brand/5' : ''
                  }`}
                  onClick={() => {
                    setScope({ kind: 'all' });
                    setScopeOpen(false);
                  }}
                >
                  <span className='text-slate-900'>
                    {t('All object types', '所有对象类型')}
                  </span>
                  <span className='text-xs text-slate-500'>
                    {objectTypes.length}
                  </span>
                </button>

                {scopeTab === 'groups'
                  ? filteredGroups.map((g) => (
                      <button
                        key={g.id}
                        type='button'
                        className={`flex w-full items-center justify-between gap-3 px-4 py-2 text-left hover:bg-slate-50 ${
                          scope.kind === 'group' && scope.groupId === g.id
                            ? 'bg-brand/5'
                            : ''
                        }`}
                        onClick={() => {
                          setScope({ kind: 'group', groupId: g.id });
                          setScopeOpen(false);
                        }}
                      >
                        <span className='flex items-center gap-2'>
                          <span className='inline-flex h-2.5 w-2.5 rounded-sm bg-emerald-500' />
                          <span className='text-slate-900'>{g.name}</span>
                        </span>
                        <span className='text-xs text-slate-500'>
                          {g.count}
                        </span>
                      </button>
                    ))
                  : filteredTypes.map((t) => (
                      <button
                        key={t.id}
                        type='button'
                        className={`flex w-full items-center justify-between gap-3 px-4 py-2 text-left hover:bg-slate-50 ${
                          scope.kind === 'objectType' &&
                          scope.objectTypeId === t.id
                            ? 'bg-brand/5'
                            : ''
                        }`}
                        onClick={() => {
                          setScope({ kind: 'objectType', objectTypeId: t.id });
                          setScopeOpen(false);
                        }}
                      >
                        <span className='flex items-center gap-2'>
                          <span className='inline-flex h-2.5 w-2.5 rounded-sm bg-teal-500' />
                          <span className='text-slate-900'>{t.name}</span>
                        </span>
                        <span className='text-xs text-slate-500'>
                          {t.count >= 1000
                            ? `${Math.round(t.count / 100) / 10}K`
                            : t.count}
                        </span>
                      </button>
                    ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className='h-full w-px bg-slate-200' />

        <div
          className={`relative flex h-full flex-1 items-center ${isLanding ? 'px-5' : 'px-4'}`}
        >
          <div className='w-full leading-tight'>
            <div className='text-[11px] font-medium text-slate-500'>
              {t('Search term', '搜索词')}
            </div>
            <input
              ref={termRef}
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              onFocus={() => setTermFocused(true)}
              onBlur={() => setTermFocused(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submit();
              }}
              placeholder={t(
                'Search for object types or objects...',
                '搜索对象类型或对象...'
              )}
              className='mt-0.5 w-full bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400'
            />
          </div>

          {showInlineSuggestion && termFocused ? (
            <div
              className='absolute top-[calc(100%+8px)] left-3 z-40 w-[520px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg'
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button
                type='button'
                className='flex w-full items-center justify-between px-4 py-3 text-left text-sm hover:bg-slate-50'
                onMouseDown={(e) => e.preventDefault()}
                onClick={submit}
              >
                <span className='flex items-center gap-2'>
                  <MagnifyingGlassIcon className='h-4 w-4 text-slate-500' />
                  <span className='font-medium text-slate-700'>
                    {t('Search', '搜索')}
                  </span>
                </span>
                <span className='text-xs text-slate-500'>
                  {t('↩ to see all results', '↩ 查看所有结果')}
                </span>
              </button>
            </div>
          ) : null}
        </div>

        {isLanding ? (
          <button
            type='button'
            className='bg-brand m-1 inline-flex h-12 w-12 items-center justify-center rounded-full text-white shadow hover:bg-blue-600'
            onClick={submit}
            aria-label={t('Search', '搜索')}
          >
            <MagnifyingGlassIcon className='h-5 w-5' />
          </button>
        ) : (
          <button
            type='button'
            className='mr-2 inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            onClick={submit}
            aria-label={t('Search', '搜索')}
          >
            <MagnifyingGlassIcon className='h-5 w-5' />
          </button>
        )}
      </div>
    </div>
  );
}
