'use client';

import { startTransition, type Dispatch, type SetStateAction } from 'react';

import { useI18n } from '@/components/layout/LanguageProvider';
import {
  healthNav,
  primaryNav,
  resourceNav
} from '@/features/ontology-manager/lib/mock-data';
import type { ActiveView } from '@/features/ontology-manager/lib/types';

type Props = {
  activeView: ActiveView;
  setActiveView: Dispatch<SetStateAction<ActiveView>>;
};

export function OntologyManagerSidebar({ activeView, setActiveView }: Props) {
  const { t } = useI18n();
  const activeClass =
    'bg-primary/10 text-primary font-semibold ring-1 ring-inset ring-primary/20';
  const inactiveClass =
    'bg-transparent text-muted-foreground hover:bg-white/60 hover:text-foreground';

  const updateView = (view: ActiveView) => {
    startTransition(() => setActiveView(view));
    window.location.hash = view;
  };

  const translateLabel = (label: string): string => {
    const translations: Record<string, string> = {
      Discover: t('Discover', '发现'),
      Proposals: t('Proposals', '提案'),
      History: t('History', '历史'),
      'Object types': t('Object types', '对象类型'),
      Properties: t('Properties', '属性'),
      'Link types': t('Link types', '链接类型'),
      'Action types': t('Action types', '动作类型'),
      Functions: t('Functions', '函数'),
      'Shared properties': t('Shared properties', '共享属性'),
      Groups: t('Groups', '分组'),
      Interfaces: t('Interfaces', '接口'),
      'Value types': t('Value types', '值类型'),
      'Health issues': t('Health issues', '健康问题'),
      Cleanup: t('Cleanup', '清理'),
      'Ontology configuration': t('Ontology configuration', '本体配置')
    };
    return translations[label] || label;
  };

  return (
    <aside className='sticky top-6 flex flex-col gap-4 self-start rounded-xl border border-slate-200 bg-slate-50 p-3'>
      <nav className='space-y-1'>
        {primaryNav.map((item) => {
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              type='button'
              onClick={() => updateView(item.id as ActiveView)}
              className={[
                'app-nav-item',
                inactiveClass,
                isActive ? activeClass : ''
              ].join(' ')}
            >
              <span className='flex items-center gap-2'>
                <item.icon className='h-4 w-4' />
                <span className='truncate'>{translateLabel(item.label)}</span>
              </span>
            </button>
          );
        })}
      </nav>

      <div className='h-px bg-slate-200' />

      <div>
        <p className='px-3 text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
          {t('Resources', '资源')}
        </p>
        <div className='mt-2 space-y-1'>
          {resourceNav.map((item) => {
            const isActive =
              (item.id === 'object-types' && activeView === 'object-types') ||
              (item.id === 'properties' && activeView === 'properties') ||
              (item.id === 'link-types' && activeView === 'link-types') ||
              (item.id === 'action-types' && activeView === 'action-types') ||
              (item.id === 'functions' && activeView === 'functions') ||
              (item.id === 'groups' && activeView === 'groups');

            const isDisabled = [
              'shared-properties',
              'interfaces',
              'value-types',
              'groups'
            ].includes(item.id);

            const onClick = () => {
              if (isDisabled) return;
              if (item.id === 'object-types') {
                updateView('object-types');
              }
              if (item.id === 'properties') {
                updateView('properties');
              }
              if (item.id === 'link-types') {
                updateView('link-types');
              }
              if (item.id === 'action-types') {
                updateView('action-types');
              }
              if (item.id === 'functions') {
                updateView('functions');
              }
              if (item.id === 'groups') {
                updateView('groups');
              }
            };

            return (
              <button
                key={item.id}
                type='button'
                onClick={onClick}
                className={[
                  'app-nav-item',
                  inactiveClass,
                  isActive ? activeClass : '',
                  isDisabled
                    ? 'cursor-not-allowed opacity-50 hover:bg-transparent'
                    : ''
                ].join(' ')}
              >
                <span className='flex items-center gap-2'>
                  <item.icon className='h-4 w-4' />
                  <span className='truncate'>{translateLabel(item.label)}</span>
                </span>
                {item.count !== undefined && item.count !== null ? (
                  <span
                    className={
                      isActive ? 'app-chip app-chip-active' : 'app-chip'
                    }
                  >
                    {item.count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className='h-px bg-slate-200' />

      <div>
        <p className='px-3 text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
          {t('Health & config', '健康与配置')}
        </p>
        <div className='mt-2 space-y-1'>
          {healthNav.map((item) => {
            const Icon = item.icon;
            const isDisabled = true;
            return (
              <button
                key={item.id}
                type='button'
                className={[
                  'app-nav-item',
                  isDisabled
                    ? 'cursor-not-allowed opacity-50 hover:bg-transparent'
                    : ''
                ].join(' ')}
                disabled={isDisabled}
              >
                <span className='flex items-center gap-2'>
                  <Icon className='h-4 w-4' />
                  <span className='truncate'>{translateLabel(item.label)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
