import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type PageContainerProps = {
  children: ReactNode;
  scrollable?: boolean;
  className?: string;
  tabs?: ReactNode;
  sidebar?: ReactNode;
};

export function PageContainer({
  children,
  scrollable = true,
  className,
  tabs,
  sidebar
}: PageContainerProps) {
  if (sidebar) {
    return (
      <div className='flex w-full min-w-0 flex-1 flex-row gap-6 p-6'>
        <aside className='sticky top-6 self-start'>{sidebar}</aside>
        <div
          className={cn(
            'flex w-full min-w-0 flex-1 flex-col gap-6',
            scrollable ? 'overflow-auto' : 'overflow-hidden',
            className
          )}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className='flex w-full min-w-0 flex-1 flex-col'>
      {tabs && <div className='border-b'>{tabs}</div>}
      <div
        className={cn(
          'flex w-full min-w-0 flex-1 flex-col gap-6 p-6',
          scrollable ? 'overflow-auto' : 'overflow-hidden',
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
