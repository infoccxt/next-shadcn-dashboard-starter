'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BracesIcon,
  DatabaseIcon,
  GitBranchIcon,
  LayersIcon
} from 'lucide-react';

function SectionCard({
  title,
  items,
  icon
}: {
  title: string;
  items: string[];
  icon: React.ReactNode;
}) {
  return (
    <Card className='gap-3 py-4'>
      <CardHeader className='px-4'>
        <CardTitle className='flex items-center gap-2 text-sm font-medium'>
          <span
            className='bg-secondary text-secondary-foreground inline-flex size-6 items-center justify-center rounded-md'
            aria-hidden='true'
          >
            {icon}
          </span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className='px-4'>
        <ul className='text-muted-foreground grid gap-1 text-sm'>
          {items.map((it) => (
            <li key={it} className='flex gap-2'>
              <span className='bg-border mt-2 size-1.5 shrink-0 rounded-full' />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function FoundryDiagram() {
  const { t } = useI18n();

  return (
    <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
      <Card>
        <CardHeader>
          <CardTitle>
            {t('Software-Defined Data Integration', '软件定义的数据集成')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='grid gap-6 md:grid-cols-2'>
            <div className='flex items-center justify-center'>
              <div className='relative aspect-square w-full max-w-md'>
                <svg
                  className='absolute inset-0 h-full w-full'
                  viewBox='0 0 200 200'
                  role='img'
                  aria-label={t('Integration ring diagram', '集成环形关系图')}
                >
                  <defs>
                    <marker
                      id='arrow'
                      markerWidth='10'
                      markerHeight='10'
                      refX='6'
                      refY='3'
                      orient='auto'
                    >
                      <path
                        d='M0,0 L6,3 L0,6 Z'
                        fill='hsl(var(--muted-foreground))'
                      />
                    </marker>
                  </defs>

                  <circle
                    cx='100'
                    cy='100'
                    r='78'
                    fill='none'
                    stroke='hsl(var(--border))'
                    strokeWidth='2'
                    strokeDasharray='4 6'
                  />

                  <path
                    d='M100 22 A78 78 0 0 1 176 102'
                    fill='none'
                    stroke='hsl(var(--muted-foreground))'
                    strokeWidth='2'
                    markerEnd='url(#arrow)'
                  />
                  <path
                    d='M176 102 A78 78 0 0 1 62 175'
                    fill='none'
                    stroke='hsl(var(--muted-foreground))'
                    strokeWidth='2'
                    markerEnd='url(#arrow)'
                  />
                  <path
                    d='M62 175 A78 78 0 0 1 100 22'
                    fill='none'
                    stroke='hsl(var(--muted-foreground))'
                    strokeWidth='2'
                    markerEnd='url(#arrow)'
                  />
                </svg>

                <div className='absolute inset-0 flex items-center justify-center'>
                  <div className='bg-card text-card-foreground border-border grid w-44 place-items-center gap-2 rounded-xl border p-4 shadow-sm'>
                    <div className='text-sm font-semibold'>FOUNDATION</div>
                    <div className='text-muted-foreground text-xs'>OS</div>
                    <div className='grid grid-cols-3 gap-1'>
                      {Array.from({ length: 9 }).map((_, i) => (
                        <span key={i} className='bg-muted size-3 rounded-sm' />
                      ))}
                    </div>
                  </div>
                </div>

                <div className='absolute top-0 left-1/2 -translate-x-1/2'>
                  <div className='bg-primary text-primary-foreground flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium shadow-sm'>
                    <DatabaseIcon className='size-4' aria-hidden='true' />
                    <span>{t('Data & Ontology', '数据与本体')}</span>
                  </div>
                </div>

                <div className='absolute bottom-0 left-0'>
                  <div className='bg-card text-card-foreground border-border grid gap-1 rounded-full border px-4 py-2 text-xs shadow-sm'>
                    <div className='font-medium'>{t('Operations', '操作')}</div>
                    <div className='text-muted-foreground'>
                      {t('& Actions', '与动作')}
                    </div>
                  </div>
                </div>

                <div className='absolute right-0 bottom-0'>
                  <div className='bg-card text-card-foreground border-border grid gap-1 rounded-full border px-4 py-2 text-xs shadow-sm'>
                    <div className='font-medium'>
                      {t('Digital Twin', '数字孪生')}
                    </div>
                    <div className='text-muted-foreground'>
                      {t('& Modeling', '与建模')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className='grid content-start gap-3'>
              <p className='text-muted-foreground text-sm leading-relaxed'>
                {t(
                  'Unlock insights faster by connecting data, modeling it as ontology objects, and exposing it safely through APIs.',
                  '通过数据连接、本体建模与 API 暴露，让洞察更快落地。'
                )}
              </p>

              <div className='grid gap-3'>
                <SectionCard
                  title={t('Data Connection', '数据连接')}
                  icon={<DatabaseIcon className='size-4' />}
                  items={[
                    t(
                      'Connect and understand any data source',
                      '连接并理解任意数据源'
                    ),
                    t('Clean & prepare', '清洗与准备'),
                    t('Pipeline modules', '流水线模块')
                  ]}
                />

                <SectionCard
                  title={t('Ontology', '本体')}
                  icon={<LayersIcon className='size-4' />}
                  items={[
                    t('Turn data into digital twins', '把数据变成数字孪生'),
                    t('Object view & lineage', '对象视图与血缘'),
                    t('Global entity understanding', '全局实体理解')
                  ]}
                />

                <SectionCard
                  title={t('Data Lineage', '数据血缘')}
                  icon={<GitBranchIcon className='size-4' />}
                  items={[
                    t('Observe changes end-to-end', '端到端观察变更'),
                    t('Automated data assets', '自动化数据资产'),
                    t('Time series and monitoring', '时序与监控')
                  ]}
                />

                <SectionCard
                  title={t('REST APIs', 'REST 接口')}
                  icon={<BracesIcon className='size-4' />}
                  items={[
                    t(
                      'Expose data safely to external systems',
                      '安全对外暴露数据'
                    ),
                    t('Typed contracts & governance', '类型契约与治理')
                  ]}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('Notes', '说明')}</CardTitle>
        </CardHeader>
        <CardContent className='text-muted-foreground grid gap-2 text-sm'>
          <p>
            {t(
              'This is a static mock to match the “ring + content” style you referenced.',
              '这是一个静态 mock，用来对齐你说的“圆环 + 内容”风格。'
            )}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
