import * as React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export * from './TableBadge';

export const TABLE_STYLES = {
  header: 'text-xs font-medium uppercase tracking-wider text-muted-foreground',
  primaryText:
    'font-medium text-sm hover:text-primary transition-colors cursor-pointer',
  techId:
    'font-mono text-xs text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded',
  date: 'text-sm text-muted-foreground',
  description: 'text-sm text-muted-foreground block max-w-xs truncate',
  iconBox: 'flex size-6 items-center justify-center rounded p-1',
  actions: 'flex items-center justify-end gap-2'
} as const;

export function TableTechId({ children }: { children: React.ReactNode }) {
  return <span className={TABLE_STYLES.techId}>{children}</span>;
}

export function TableDate({ date }: { date: string | Date | number }) {
  if (!date) return <span className='text-muted-foreground'>—</span>;
  const d = new Date(date);
  const formatted = d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  return <span className={TABLE_STYLES.date}>{formatted}</span>;
}

export function TableDescription({ children }: { children: React.ReactNode }) {
  return (
    <span className={TABLE_STYLES.description}>
      {children && children !== '—' ? children : '—'}
    </span>
  );
}

export function TableIcon({
  icon: Icon,
  color
}: {
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
  color?: string;
}) {
  return (
    <div
      className={cn(
        TABLE_STYLES.iconBox,
        color || 'bg-primary/20 text-primary'
      )}
    >
      <Icon className='size-4 stroke-[1.5]' />
    </div>
  );
}

export function TablePrimaryText({
  children,
  onClick,
  className
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  if (onClick) {
    return (
      <button
        type='button'
        onClick={onClick}
        className={cn(TABLE_STYLES.primaryText, className)}
      >
        {children}
      </button>
    );
  }
  return (
    <span className={cn(TABLE_STYLES.primaryText, className)}>{children}</span>
  );
}

export function TableAction({
  children,
  onClick,
  className
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type='button'
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      className={cn(
        'text-primary text-sm transition hover:underline',
        className
      )}
    >
      {children}
    </button>
  );
}
