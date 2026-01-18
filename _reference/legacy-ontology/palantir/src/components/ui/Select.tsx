import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, children, ...props }, ref) => {
    return (
      <div className='space-y-1.5'>
        <select
          className={cn(
            'border-input bg-background text-foreground shadow-subtle focus-visible:ring-ring/40 focus-visible:ring-offset-background flex h-10 w-full rounded-md border px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-destructive focus-visible:ring-destructive/40',
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        {error && <p className='text-destructive text-xs'>{error}</p>}
      </div>
    );
  }
);
Select.displayName = 'Select';

export { Select };
