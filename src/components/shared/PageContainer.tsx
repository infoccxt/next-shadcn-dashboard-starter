import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type PageContainerProps = {
  children: ReactNode;
  scrollable?: boolean;
  className?: string;
};

export function PageContainer({
  children,
  scrollable = true,
  className
}: PageContainerProps) {
  return (
    <div
      className={cn(
        'flex w-full min-w-0 flex-1 flex-col gap-6 p-6',
        scrollable ? 'overflow-auto' : 'overflow-hidden',
        className
      )}
    >
      {children}
    </div>
  );
}
