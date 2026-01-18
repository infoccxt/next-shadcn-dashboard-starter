'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, PlayIcon } from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';

export default function AipLogicPage({
  params
}: {
  params: Promise<{ id: string; logicId: string }>;
}) {
  const { id, logicId } = use(params);
  const [functionName, setFunctionName] = useState(
    'Ontology Augmented Generation'
  );
  const [userQuestion, setUserQuestion] = useState(
    'What is the recommended treatment for Tuberculosis?'
  );
  const [activeTab, setActiveTab] = useState<
    'input' | 'output' | 'trial' | 'errors'
  >('trial');
  const [showConfigDetails, setShowConfigDetails] = useState(false);
  const { t } = useI18n();
  const defaultLlmPrompt = `Your task is to summarize a short text snippet from a scientific article, and extract a list of entities mentioned.

The list of entities could be of any one of the following categories:
- "biological specimens" - For example: neuron, liver, human, etc...
- "harmful agents" - For example: e coli, coronavirus, alcohol, etc...
- "healthcare organizations" - For example: Center for Disease Control, National Institute of Health, or pharma companies...
- "treatments" - For example: paracetamol, penicillin, etc...
- "symptoms" - For example: cough, fever, nausea, etc ...
Please do not include any entities that don't fall in any of the above categories. If the text contains no relevant entities, return an empty list.

Make sure each item in the list of entities refers to only one entity in the singular form without any adjective prefixes or explanation.
So I expect the entity to be "T Cell" instead of "inactive T Cells and B Cells".

It is very important that there are no duplicates in your final list of entities!`;

  const trialRows = [
    {
      id: 'trial-1',
      content: 'diseases (NTDs) and highlights shared characteristics.',
      response: {
        summary:
          'The article discusses the similarities between tuberculosis (TB) and neglected tropical diseases (NTDs), aiming to raise awareness of TB within the NTD framework and apply successful strategies from NTD control to combat the TB epidemic.',
        entities: ['tuberculosis']
      }
    },
    {
      id: 'trial-2',
      content: 'of NTDs include underlying burden of disease, influen',
      response: {
        summary:
          'The text discusses the burden and neglect of neglected tropical diseases (NTDs) and suggests that principles from NTD control programs could be applied to ending tuberculosis (TB).',
        entities: ['tuberculosis', 'World Health Organization']
      }
    }
  ];

  const outputFields = [
    { name: 'summary', type: 'String' },
    { name: 'entities', type: 'Array' }
  ];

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
              <p className='text-xs font-medium text-slate-500'>AIP Logic</p>
              <div className='flex items-baseline gap-2'>
                <input
                  value={functionName}
                  onChange={(e) => setFunctionName(e.target.value)}
                  className='w-80 text-base font-semibold text-slate-900 outline-none'
                />
                <span className='text-[11px] text-slate-500'>
                  /{id}/{logicId}
                </span>
              </div>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'>
              {t('Save', '保存')}
            </button>
            <button className='bg-brand rounded-md px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'>
              {t('Publish', '发布')}
            </button>
          </div>
        </div>
      </header>

      <div className='flex flex-1 overflow-hidden'>
        <main className='flex flex-1 flex-col gap-4 px-6 py-6'>
          <section className='space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
            <div className='flex items-center justify-between'>
              <p className='text-xs font-semibold text-slate-500'>
                {t('Instructions', '说明')}
              </p>
              <span className='text-xs text-slate-400'>
                {t('LLM flow guide', 'LLM 流程指南')}
              </span>
            </div>
            <div className='max-h-52 overflow-y-auto rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700'>
              <pre className='font-sans whitespace-pre-wrap'>
                {defaultLlmPrompt}
              </pre>
            </div>
            <div className='grid gap-4 md:grid-cols-3'>
              <div className='rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-600'>
                <p className='text-[11px] font-semibold text-slate-500'>
                  {t('Provide input data', '提供输入数据')}
                </p>
                <p className='mt-2 text-sm font-semibold text-slate-900'>
                  content
                </p>
                <p className='mt-1 text-[11px] text-slate-500'>
                  {t('Single string column', '单字符串列')}
                </p>
              </div>
              <div className='rounded-xl border border-slate-200 bg-white p-3 text-xs'>
                <div className='flex items-center justify-between'>
                  <p className='text-[11px] font-semibold text-slate-500'>
                    {t('Model', '模型')}
                  </p>
                  <button
                    onClick={() => setShowConfigDetails((prev) => !prev)}
                    className='text-[10px] font-semibold text-slate-500 underline-offset-4 hover:underline'
                  >
                    {showConfigDetails
                      ? t('Hide configurations', '隐藏配置')
                      : t('Show configurations', '显示配置')}
                  </button>
                </div>
                <p className='mt-2 text-sm font-semibold text-slate-900'>
                  GPT-4o
                </p>
                {showConfigDetails && (
                  <p className='mt-1 text-[11px] text-slate-500'>
                    Temperature 0.2 • Max tokens 1024 • TopP 0.95
                  </p>
                )}
              </div>
              <div className='rounded-xl border border-slate-200 bg-white p-3 text-xs'>
                <p className='text-[11px] font-semibold text-slate-500'>
                  {t('Output type', '输出类型')}
                </p>
                <div className='mt-2 flex items-center gap-2'>
                  <span className='rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600'>
                    {t('Struct', '结构')}
                  </span>
                  <span className='text-[11px] text-slate-500'>response</span>
                </div>
                <div className='mt-3 space-y-2 text-[11px] text-slate-500'>
                  {outputFields.map((field) => (
                    <div
                      key={field.name}
                      className='flex items-center justify-between'
                    >
                      <span>{field.name}</span>
                      <span className='text-[10px] text-slate-400'>
                        {field.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className='space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
            <div className='flex items-center justify-between'>
              <h2 className='text-sm font-semibold text-slate-800'>
                {t('Logic graph', '逻辑图')}
              </h2>
              <button className='flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'>
                <PlayIcon className='h-4 w-4' />
                {t('Preview run', '预览运行')}
              </button>
            </div>
            <div className='grid gap-4 md:grid-cols-3'>
              <div className='rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs'>
                <p className='text-[11px] font-semibold text-slate-500'>
                  {t('Input', '输入')}
                </p>
                <p className='mt-1 text-sm font-semibold text-slate-900'>
                  userQuestion
                </p>
                <p className='mt-2 text-[11px] text-slate-500'>
                  {t('String', '字符串')}
                </p>
              </div>
              <div className='rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs'>
                <p className='text-[11px] font-semibold text-slate-500'>
                  {t('Semantic search', '语义搜索')}
                </p>
                <p className='mt-1 text-sm font-semibold text-slate-900'>
                  Chunks
                </p>
                <p className='mt-2 text-[11px] text-slate-500'>
                  {t('Embedding property', '嵌入属性')}
                </p>
              </div>
              <div className='rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs'>
                <p className='text-[11px] font-semibold text-slate-500'>
                  {t('Use LLM', '使用 LLM')}
                </p>
                <p className='mt-1 text-sm font-semibold text-slate-900'>
                  Answer
                </p>
                <p className='mt-2 text-[11px] text-slate-500'>
                  {t('Single completion', '单条完成')}
                </p>
              </div>
            </div>
          </section>

          <section className='space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2 text-xs font-semibold text-slate-500'>
                {['Input table', 'Output table', 'Trial run', 'Errors'].map(
                  (tab) => (
                    <button
                      key={tab}
                      onClick={() =>
                        setActiveTab(
                          tab === 'Input table'
                            ? 'input'
                            : tab === 'Output table'
                              ? 'output'
                              : tab === 'Trial run'
                                ? 'trial'
                                : 'errors'
                        )
                      }
                      className={`rounded-full px-3 py-1 transition ${
                        activeTab ===
                        (tab === 'Input table'
                          ? 'input'
                          : tab === 'Output table'
                            ? 'output'
                            : tab === 'Trial run'
                              ? 'trial'
                              : 'errors')
                          ? 'bg-brand/10 text-brand'
                          : 'text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>
              <button className='flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'>
                <PlayIcon className='h-4 w-4' />
                Run
              </button>
            </div>
            {activeTab === 'trial' ? (
              <div className='space-y-3 text-xs text-slate-700'>
                {trialRows.map((row) => (
                  <div
                    key={row.id}
                    className='rounded-md border border-slate-100 bg-slate-50 p-3'
                  >
                    <div className='flex items-center justify-between text-[11px] text-slate-500'>
                      <span>content</span>
                      <span className='font-mono text-[10px] text-slate-400'>
                        1 input sampled
                      </span>
                    </div>
                    <p className='mt-1 text-sm font-semibold text-slate-900'>
                      {row.content}
                    </p>
                    <div className='mt-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] text-slate-500'>
                      {'{'}
                      <span className='font-mono text-[10px] text-slate-400'>
                        {`"summary": "${row.response.summary}"`}
                      </span>
                      {'}'}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className='rounded-md border border-dashed border-slate-200 p-4 text-xs text-slate-500'>
                {activeTab === 'input' && 'Input table views will appear here.'}
                {activeTab === 'output' &&
                  'Output tables will appear here after deployment.'}
                {activeTab === 'errors' && 'No errors to show.'}
              </div>
            )}
          </section>
        </main>

        <aside className='w-72 border-l border-slate-200 bg-white p-4'>
          <p className='text-xs font-semibold text-slate-500'>Test input</p>
          <label className='mt-3 block text-xs font-medium text-slate-600'>
            userQuestion
          </label>
          <textarea
            value={userQuestion}
            onChange={(e) => setUserQuestion(e.target.value)}
            rows={6}
            className='mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-xs'
          />
          <button className='bg-brand mt-4 w-full rounded-md px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'>
            Run preview
          </button>
          <div className='mt-6 rounded-md border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600'>
            {t(
              'Output will appear here after a preview run.',
              '输出将在预览运行后显示。'
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
