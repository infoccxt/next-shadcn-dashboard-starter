import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center',
        className
      )}
    >
      {icon && (
        <div className='text-muted-foreground mb-4 flex h-12 w-12 items-center justify-center'>
          {icon}
        </div>
      )}
      <h3 className='text-foreground mb-2 text-base font-semibold'>{title}</h3>
      {description && (
        <p className='text-muted-foreground mb-6 max-w-md text-sm'>
          {description}
        </p>
      )}
      {action && (
        <Button onClick={action.onClick} size='sm'>
          {action.label}
        </Button>
      )}
    </div>
  );
}
