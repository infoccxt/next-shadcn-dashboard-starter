'use client';

import { ReactNode } from 'react';
import { OntologyTabs, type OntologyNavCounts } from './OntologyTabs';

export function OntologySidebar({
  title = 'IDC 数据中心',
  hint = '提示：选择左侧分类，在右侧管理对应的本体资源。',
  counts,
  extra
}: {
  title?: string;
  hint?: string;
  counts?: OntologyNavCounts;
  extra?: ReactNode;
}) {
  return (
    <div className='flex w-56 flex-col gap-3'>
      <div className='bg-card border-border rounded-lg border p-3'>
        <div className='text-sm font-semibold'>{title}</div>
        <div className='text-muted-foreground mt-1 text-xs'>{hint}</div>
        {extra ? <div className='mt-3'>{extra}</div> : null}
      </div>

      <OntologyTabs counts={counts} />
    </div>
  );
}
