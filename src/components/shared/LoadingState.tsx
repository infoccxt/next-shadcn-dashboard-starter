import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

interface LoadingStateProps {
  rows?: number;
  columns?: number;
  className?: string;
  type?: 'table' | 'card' | 'list' | 'detail';
}

export function LoadingState({
  rows = 5,
  columns = 3,
  className,
  type = 'table'
}: LoadingStateProps) {
  if (type === 'table') {
    return (
      <div className={cn('space-y-3', className)}>
        <div className='flex items-center gap-2'>
          <Skeleton className='h-9 flex-1' />
          <Skeleton className='h-9 w-32' />
        </div>
        <div className='rounded-lg border'>
          <div className='border-b p-4'>
            <div className='flex gap-4'>
              {Array.from({ length: columns }).map((_, i) => (
                <Skeleton key={i} className='h-4 flex-1' />
              ))}
            </div>
          </div>
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className='border-b p-4 last:border-b-0'>
              <div className='flex gap-4'>
                {Array.from({ length: columns }).map((_, j) => (
                  <Skeleton key={j} className='h-4 flex-1' />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'card') {
    return (
      <div
        className={cn('grid gap-4 md:grid-cols-2 lg:grid-cols-3', className)}
      >
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className='space-y-3 rounded-lg border p-4'>
            <Skeleton className='h-5 w-3/4' />
            <Skeleton className='h-4 w-full' />
            <Skeleton className='h-4 w-5/6' />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className={cn('space-y-3', className)}>
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className='flex items-center gap-3'>
            <Skeleton className='h-10 w-10 rounded-full' />
            <div className='flex-1 space-y-2'>
              <Skeleton className='h-4 w-1/3' />
              <Skeleton className='h-3 w-2/3' />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'detail') {
    return (
      <div className={cn('space-y-6', className)}>
        <div className='flex items-start gap-4'>
          <Skeleton className='h-10 w-10 rounded-lg' />
          <div className='flex-1 space-y-2'>
            <Skeleton className='h-8 w-1/3' />
            <Skeleton className='h-4 w-1/2' />
          </div>
        </div>
        <div className='grid gap-4 md:grid-cols-2'>
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className='space-y-3 rounded-lg border p-4'>
              <Skeleton className='h-5 w-1/4' />
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className='flex justify-between'>
                  <Skeleton className='h-4 w-1/3' />
                  <Skeleton className='h-4 w-1/4' />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
