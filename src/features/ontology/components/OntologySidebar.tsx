'use client';

import { ReactNode } from 'react';
import { OntologyTabs, type OntologyNavCounts } from './OntologyTabs';
import { OntologySwitcher } from './OntologySwitcher';

export function OntologySidebar({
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
    <div className='flex w-64 flex-col gap-3'>
      <div className='bg-card border-border rounded-lg border p-3'>
        <OntologySwitcher />
        <div className='text-muted-foreground mt-2 text-xs'>{hint}</div>
        {extra ? <div className='mt-3'>{extra}</div> : null}
      </div>

      <OntologyTabs counts={counts} />
    </div>
  );
}
