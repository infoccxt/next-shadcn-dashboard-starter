import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface ErrorStateProps {
  icon?: ReactNode;
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export function ErrorState({
  icon,
  title = 'Error',
  message,
  onRetry,
  retryLabel = 'Retry',
  className
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        'border-destructive/50 bg-destructive/10 flex flex-col items-center justify-center rounded-lg border p-12 text-center',
        className
      )}
    >
      <div className='text-destructive mb-4 flex h-12 w-12 items-center justify-center'>
        {icon || <ExclamationTriangleIcon className='h-12 w-12' />}
      </div>
      <h3 className='text-destructive mb-2 text-base font-semibold'>{title}</h3>
      <p className='text-destructive/80 mb-6 max-w-md text-sm'>{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant='outline' size='sm'>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
