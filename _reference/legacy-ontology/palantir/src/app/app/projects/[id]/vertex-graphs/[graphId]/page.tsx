'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeftIcon,
  Squares2X2Icon,
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  ChevronDownIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';

type VertexObject = {
  id: string;
  name: string;
  count: number;
};

const AVAILABLE_OBJECTS: VertexObject[] = [
  { id: 'chunks', name: 'Chunk', count: 12 },
  { id: 'entities', name: 'Entity', count: 8 }
];

const SELECTION_PREVIEW_ROWS = [
  {
    id: 'preview-1',
    title: 'Text snippet discusses treatment advances',
    subtitle: 'ri.mio.main.media-it...',
    entity: 'Tuberculosis preventioN',
    media: 'Tuberculosis_in_the_United_States',
    tokens: '2'
  },
  {
    id: 'preview-2',
    title: 'Review highlights neglected tropical diseases',
    subtitle: 'ri.mio.main.media-it...',
    entity: 'NTDs control',
    media: 'Comparison_and_Lessons_Learned',
    tokens: '4'
  },
  {
    id: 'preview-3',
    title: 'Self-reported race and surveillance efforts',
    subtitle: 'ri.mio.main.media-it...',
    entity: 'Surveillance System',
    media: 'Impact_of_Alcohol_Abuse_on_the_Adaptive_Immune_System',
    tokens: '6'
  },
  {
    id: 'preview-4',
    title: 'The elevation of novel therapies and drugs',
    subtitle: 'ri.mio.main.media-it...',
    entity: 'World Health Organization',
    media: 'Programmatic_Management_of_Drug-Resistant_Tuberculosis',
    tokens: '7'
  }
];

export default function VertexGraphPage({
  params
}: {
  params: Promise<{ id: string; graphId: string }>;
}) {
  const { id, graphId } = use(params);
  const [graphName, setGraphName] = useState('Knowledge Graph');
  const [showAddObject, setShowAddObject] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [templateName, setTemplateName] = useState('Knowledge Graph Template');
  const [selectedObjects, setSelectedObjects] = useState<string[]>([
    'chunks',
    'entities'
  ]);

  const { t } = useI18n();
  return (
    <div className='flex h-screen flex-col bg-slate-50'>
      <header className='border-b border-slate-200 bg-white px-4 py-3'>
        <div className='flex items-center justify-between gap-4'>
          <div className='flex items-center gap-3'>
            <Link
              href={`/app/projects/${id}`}
              className='rounded p-1 hover:bg-slate-100'
            >
              <ArrowLeftIcon className='h-5 w-5 text-slate-600' />
            </Link>
            <div>
              <p className='text-xs font-medium text-slate-500'>Vertex Graph</p>
              <input
                value={graphName}
                onChange={(e) => setGraphName(e.target.value)}
                className='w-64 text-base font-semibold text-slate-900 outline-none'
              />
              <p className='text-[11px] text-slate-500'>
                /{id}/{graphId}
              </p>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'>
              Save
            </button>
            <button
              onClick={() => setShowTemplateModal(true)}
              className='bg-brand rounded-md px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'
            >
              Save as template
            </button>
          </div>
        </div>
      </header>

      <div className='flex flex-1 overflow-hidden'>
        <aside className='w-56 border-r border-slate-200 bg-white p-4'>
          <p className='text-xs font-semibold text-slate-500'>Objects</p>
          <div className='mt-3 space-y-2'>
            {AVAILABLE_OBJECTS.map((obj) => (
              <label
                key={obj.id}
                className='flex items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-700'
              >
                <span>{obj.name}</span>
                <span className='text-[11px] text-slate-500'>{obj.count}</span>
              </label>
            ))}
          </div>
          <button
            onClick={() => setShowAddObject(true)}
            className='mt-4 flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-slate-400'
          >
            <PlusIcon className='h-4 w-4' />
            Add object
          </button>
        </aside>

        <main className='relative flex-1 bg-slate-100'>
          <div className='absolute top-4 left-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm'>
            <button
              onClick={() => setShowAddObject(true)}
              className='flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50'
            >
              <PlusIcon className='h-3.5 w-3.5' />
              Add object
            </button>
            <button className='flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50'>
              <MagnifyingGlassIcon className='h-3.5 w-3.5' />
              Search around
            </button>
            <button className='flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50'>
              <AdjustmentsHorizontalIcon className='h-3.5 w-3.5' />
              Layout
              <ChevronDownIcon className='h-3.5 w-3.5' />
            </button>
          </div>

          <div className='flex h-full gap-4 px-6 pt-16 pb-6'>
            <div className='w-80 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm'>
              <div className='flex items-center justify-between text-xs font-semibold text-slate-500'>
                <span>{t('Selection preview', '选择预览')}</span>
                <span>
                  {t('{count} nodes', '{count} 个节点').replace(
                    '{count}',
                    String(SELECTION_PREVIEW_ROWS.length)
                  )}
                </span>
              </div>
              <div className='space-y-2 text-xs text-slate-600'>
                {SELECTION_PREVIEW_ROWS.map((row) => (
                  <div
                    key={row.id}
                    className='rounded-lg border border-slate-200 bg-slate-50 px-3 py-2'
                  >
                    <p className='text-[11px] text-slate-500'>{row.subtitle}</p>
                    <p className='text-sm font-medium text-slate-900'>
                      {row.title}
                    </p>
                    <p className='text-[11px] text-slate-500'>
                      {row.media} • token {row.tokens}
                    </p>
                  </div>
                ))}
              </div>
              <button className='flex w-full items-center justify-between rounded-md border border-dashed border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-slate-400 hover:text-slate-900'>
                {t('Add selected', '添加所选')}{' '}
                <span>({SELECTION_PREVIEW_ROWS.length})</span>
              </button>
            </div>
            <div className='flex-1 rounded-2xl border border-slate-200 bg-white shadow-sm'>
              <div className='flex h-full items-center justify-center'>
                <div className='grid gap-6 md:grid-cols-2'>
                  {selectedObjects.map((objId) => {
                    const obj = AVAILABLE_OBJECTS.find(
                      (item) => item.id === objId
                    );
                    if (!obj) return null;
                    return (
                      <div
                        key={obj.id}
                        className='flex h-32 w-56 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white text-sm text-slate-700 shadow'
                      >
                        <Squares2X2Icon className='h-6 w-6 text-slate-500' />
                        <p className='mt-2 font-semibold text-slate-900'>
                          {obj.name}
                        </p>
                        <p className='text-xs text-slate-500'>
                          {obj.count} nodes
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {showAddObject && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
          <div className='w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-xl'>
            <h3 className='text-base font-semibold text-slate-900'>
              Add objects
            </h3>
            <p className='mt-1 text-xs text-slate-500'>
              Select Chunk and Entity objects to seed the knowledge graph.
            </p>
            <div className='mt-4 space-y-2'>
              {AVAILABLE_OBJECTS.map((obj) => (
                <label
                  key={obj.id}
                  className='flex items-center gap-2 text-sm text-slate-700'
                >
                  <input
                    type='checkbox'
                    checked={selectedObjects.includes(obj.id)}
                    onChange={() => {
                      setSelectedObjects((prev) =>
                        prev.includes(obj.id)
                          ? prev.filter((item) => item !== obj.id)
                          : [...prev, obj.id]
                      );
                    }}
                  />
                  {obj.name}
                </label>
              ))}
            </div>
            <div className='mt-6 flex justify-end gap-2'>
              <button
                onClick={() => setShowAddObject(false)}
                className='rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddObject(false)}
                className='bg-brand rounded-md px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'
              >
                Add selected
              </button>
            </div>
          </div>
        </div>
      )}

      {showTemplateModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
          <div className='w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-xl'>
            <h3 className='text-base font-semibold text-slate-900'>
              Save as template
            </h3>
            <p className='mt-1 text-xs text-slate-500'>
              Reuse this layout with a Chunk object as input.
            </p>
            <div className='mt-4'>
              <label className='text-xs font-medium text-slate-600'>
                Template name
              </label>
              <input
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                className='mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-sm'
              />
            </div>
            <div className='mt-6 flex justify-end gap-2'>
              <button
                onClick={() => setShowTemplateModal(false)}
                className='rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'
              >
                Cancel
              </button>
              <button
                onClick={() => setShowTemplateModal(false)}
                className='bg-brand rounded-md px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'
              >
                Save template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
