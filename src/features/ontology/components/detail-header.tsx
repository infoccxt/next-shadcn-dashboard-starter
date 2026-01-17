'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export interface DetailHeaderTab {
  id: string;
  label: string;
  icon?: ReactNode;
  count?: number;
  active?: boolean;
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
}

interface OntologyDetailHeaderProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  status?: string;
  description?: string;
  tabs: DetailHeaderTab[];
  actions?: ReactNode;
}

export function OntologyDetailHeader({
  icon,
  title,
  subtitle,
  status,
  description,
  tabs,
  actions
}: OntologyDetailHeaderProps) {
  return (
    <div className='bg-background border-b'>
      {actions && (
        <div className='flex items-center justify-end px-6 py-2'>
          <div className='flex items-center gap-2'>{actions}</div>
        </div>
      )}

      <div className='px-6 pt-6 pb-6'>
        <div className='flex items-start gap-4'>
          <div className='bg-muted text-muted-foreground flex h-10 w-10 shrink-0 items-center justify-center rounded-lg'>
            {icon}
          </div>
          <div className='flex-1 space-y-1'>
            <div className='flex items-center gap-3'>
              <h1 className='text-foreground text-2xl font-bold tracking-tight'>
                {title}
              </h1>
              {status && (
                <Badge
                  variant={status === 'Active' ? 'default' : 'secondary'}
                  className={cn(
                    'capitalize',
                    status === 'Active' && 'bg-success hover:bg-success/90'
                  )}
                >
                  {status}
                </Badge>
              )}
            </div>
            <div className='text-muted-foreground flex items-center gap-2 text-sm'>
              {subtitle && <span className='font-mono'>{subtitle}</span>}
              {description && (
                <>
                  <span className='bg-border h-1 w-1 rounded-full' />
                  <span>{description}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {tabs.length > 0 && (
        <div className='flex items-center gap-6 px-6'>
          {tabs.map((tab) => {
            const content = (
              <>
                {tab.icon && (
                  <span
                    className={cn(
                      'h-4 w-4',
                      tab.active
                        ? 'text-primary'
                        : 'text-muted-foreground group-hover:text-foreground'
                    )}
                  >
                    {tab.icon}
                  </span>
                )}
                {tab.label}
                {typeof tab.count === 'number' && (
                  <Badge
                    variant='secondary'
                    className='ml-1 h-5 px-1.5 text-xs'
                  >
                    {tab.count}
                  </Badge>
                )}
              </>
            );

            const className = cn(
              'group flex items-center gap-2 border-b-2 py-3 text-sm font-medium transition-colors',
              tab.active
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground',
              tab.disabled && 'cursor-not-allowed opacity-50'
            );

            if (tab.href && !tab.disabled) {
              return (
                <Link key={tab.id} href={tab.href} className={className}>
                  {content}
                </Link>
              );
            }

            return (
              <button
                key={tab.id}
                onClick={tab.onClick}
                disabled={tab.disabled}
                className={className}
              >
                {content}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
