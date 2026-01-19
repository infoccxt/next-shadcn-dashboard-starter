'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TableListStatusFilterProps {
  currentFilter: 'all' | 'generated' | 'applied' | 'failed';
  onFilterChange: (filter: 'all' | 'generated' | 'applied' | 'failed') => void;
  counts: {
    all: number;
    generated: number;
    applied: number;
    failed: number;
  };
}

export function TableListStatusFilter({
  currentFilter,
  onFilterChange,
  counts
}: TableListStatusFilterProps) {
  const filters = [
    { value: 'all' as const, label: '全部', count: counts.all },
    {
      value: 'generated' as const,
      label: '待审查',
      count: counts.generated
    },
    {
      value: 'applied' as const,
      label: '语义化完成',
      count: counts.applied
    },
    { value: 'failed' as const, label: '失败', count: counts.failed }
  ];

  return (
    <div className='flex flex-wrap items-center gap-1.5 border-b px-3 py-2'>
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={currentFilter === filter.value ? 'default' : 'ghost'}
          size='sm'
          className='h-7 gap-1 text-xs'
          onClick={() => onFilterChange(filter.value)}
        >
          {filter.label}
          <span
            className={cn(
              'rounded-full px-1.5',
              currentFilter === filter.value
                ? 'bg-primary-foreground/20'
                : 'bg-muted'
            )}
          >
            {filter.count}
          </span>
        </Button>
      ))}
    </div>
  );
}
