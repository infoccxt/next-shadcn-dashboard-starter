import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ResourceListItemProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  onClick?: () => void;
  actions?: ReactNode;
  className?: string;
}

export function ResourceListItem({
  icon,
  title,
  subtitle,
  onClick,
  actions,
  className
}: ResourceListItemProps) {
  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      onClick={onClick}
      className={cn(
        'flex w-full items-center justify-between px-4 py-3 transition-colors',
        onClick && 'hover:bg-muted/50 cursor-pointer',
        className
      )}
    >
      <div className='flex items-center gap-3 overflow-hidden'>
        <div className='bg-muted text-muted-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-md'>
          {icon}
        </div>
        <div className='min-w-0 flex-1 text-left'>
          <p className='text-foreground truncate text-sm font-medium'>
            {title}
          </p>
          {subtitle && (
            <p className='text-muted-foreground truncate font-mono text-xs'>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {actions && (
        <div className='ml-4 flex shrink-0 items-center gap-2'>{actions}</div>
      )}
    </Component>
  );
}
