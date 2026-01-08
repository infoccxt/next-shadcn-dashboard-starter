import { ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export type PageHeaderBreadcrumb = {
  label: string;
  href?: string;
};

type PageHeaderProps = {
  title: string;
  description?: string;
  right?: ReactNode;
  breadcrumbs?: PageHeaderBreadcrumb[];
  className?: string;
};

export function PageHeader({
  title,
  description,
  right,
  breadcrumbs,
  className
}: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-3 border-b pb-4', className)}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label='Breadcrumb' className='text-muted-foreground text-sm'>
          <ol className='flex flex-wrap items-center gap-1'>
            {breadcrumbs.map((item, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li
                  key={`${item.label}-${idx}`}
                  className='flex items-center gap-1'
                >
                  {item.href && !isLast ? (
                    <Link href={item.href} className='hover:text-foreground'>
                      {item.label}
                    </Link>
                  ) : (
                    <span className={isLast ? 'text-foreground' : undefined}>
                      {item.label}
                    </span>
                  )}
                  {!isLast && <span className='px-1'>/</span>}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <div className='flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between'>
        <div className='min-w-0 space-y-1'>
          <h1 className='text-2xl leading-tight font-semibold'>{title}</h1>
          {description && (
            <p className='text-muted-foreground text-sm'>{description}</p>
          )}
        </div>
        {right && (
          <div className='flex shrink-0 items-center gap-2'>{right}</div>
        )}
      </div>
    </div>
  );
}
