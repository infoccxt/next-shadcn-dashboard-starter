import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <div className='space-y-1.5'>
        <input
          type={type}
          className={cn(
            'border-input bg-background text-foreground shadow-subtle file:text-foreground placeholder:text-muted-foreground focus-visible:ring-ring/40 focus-visible:ring-offset-background flex h-10 w-full rounded-md border px-3 py-2 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-destructive focus-visible:ring-destructive/40',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className='text-destructive text-xs'>{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };
