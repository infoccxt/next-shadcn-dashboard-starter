import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DetailItemProps {
  label: string;
  value: ReactNode;
  className?: string;
}

export function DetailItem({ label, value, className }: DetailItemProps) {
  return (
    <div
      className={cn('grid grid-cols-[120px_auto_1fr] gap-2 text-sm', className)}
    >
      <span className='text-muted-foreground truncate font-medium'>
        {label}
      </span>
      <span className='text-muted-foreground/50'>:</span>
      <div className='text-foreground min-w-0 font-medium break-words'>
        {value}
      </div>
    </div>
  );
}

interface DetailListProps {
  children: ReactNode;
  className?: string;
}

export function DetailList({ children, className }: DetailListProps) {
  return <div className={cn('space-y-3', className)}>{children}</div>;
}
