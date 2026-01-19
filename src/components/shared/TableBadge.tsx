import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type TableBadgeVariant =
  | 'active'
  | 'inactive'
  | 'experimental'
  | 'default';

export function TableBadge({
  variant,
  children,
  className
}: {
  variant: TableBadgeVariant;
  children: React.ReactNode;
  className?: string;
}) {
  const variantStyles = {
    active: 'bg-success text-success-foreground hover:bg-success/90',
    inactive: 'bg-muted text-muted-foreground hover:bg-muted/90',
    experimental: 'bg-warning text-warning-foreground hover:bg-warning/90',
    default: 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
  };

  return (
    <Badge
      variant='outline'
      className={cn(
        'h-5 border-0 px-2 text-xs font-normal',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </Badge>
  );
}
