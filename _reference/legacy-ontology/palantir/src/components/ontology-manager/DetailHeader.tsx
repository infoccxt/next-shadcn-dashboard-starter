import type { ComponentType, ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

type BreadcrumbItem = {
  label: string;
  href?: string;
  disabled?: boolean;
};

type NavItem = {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
  active?: boolean;
  disabled?: boolean;
  badge?: string | number;
};

export function OntologyDetailHeader({
  breadcrumbs,
  title,
  subtitle,
  icon,
  statusIcon,
  navItems
}: {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  subtitle?: string;
  icon: ReactNode;
  statusIcon?: ReactNode;
  navItems?: NavItem[];
}) {
  return (
    <div className='border-b border-slate-200 bg-white'>
      <div className='px-6 pt-4 pb-3'>
        <nav className='mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-600'>
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            const isDisabled = crumb.disabled || isLast;
            const content = isDisabled ? (
              <span
                className={cn(
                  'font-medium',
                  isLast ? 'text-slate-900' : 'text-slate-400'
                )}
              >
                {crumb.label}
              </span>
            ) : crumb.href ? (
              <Link
                href={crumb.href}
                className='transition-colors hover:text-slate-900'
              >
                {crumb.label}
              </Link>
            ) : (
              <span className='text-slate-600'>{crumb.label}</span>
            );

            return (
              <span
                key={`${crumb.label}-${index}`}
                className='flex items-center gap-2'
              >
                {content}
                {!isLast && (
                  <ChevronRightIcon className='h-4 w-4 text-slate-400' />
                )}
              </span>
            );
          })}
        </nav>

        <div className='flex items-start gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded bg-slate-100'>
            {icon}
          </div>
          <div className='min-w-0 flex-1'>
            <div className='flex items-center gap-2'>
              <h1 className='text-lg font-semibold text-slate-900'>{title}</h1>
              {statusIcon}
            </div>
            {subtitle && (
              <div className='mt-1 flex items-center gap-2 text-xs text-slate-500'>
                <span className='truncate'>{subtitle}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {navItems && navItems.length > 0 && (
        <nav className='flex items-center gap-1 overflow-x-auto border-t border-slate-200 px-6'>
          {(() => {
            const leftItems = navItems.filter((item) => !item.disabled);
            const rightItems = navItems.filter((item) => item.disabled);

            const renderItem = (item: NavItem) => {
              const Icon = item.icon;
              const isActive = Boolean(item.active);
              const isDisabled = Boolean(item.disabled);
              const baseClass =
                'flex items-center gap-2 rounded-t-md px-4 py-3 text-sm font-medium transition-colors border-b-2 flex-shrink-0';
              const stateClass = isDisabled
                ? 'cursor-not-allowed text-slate-400 border-transparent'
                : isActive
                  ? 'border-brand text-slate-900 bg-white'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300';
              const itemClass = cn(baseClass, stateClass);

              const content = (
                <>
                  <Icon
                    className={cn('h-4 w-4', isDisabled && 'text-slate-300')}
                  />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={cn(
                        'ml-1 rounded-full px-2 py-0.5 text-xs',
                        isActive
                          ? 'bg-brand/10 text-brand'
                          : 'bg-slate-100 text-slate-500'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              );

              if (isDisabled || !item.href) {
                return (
                  <span
                    key={item.id}
                    className={itemClass}
                    aria-disabled='true'
                  >
                    {content}
                  </span>
                );
              }

              return (
                <Link key={item.id} href={item.href} className={itemClass}>
                  {content}
                </Link>
              );
            };

            return (
              <>
                {leftItems.map(renderItem)}
                {rightItems.length > 0 && (
                  <div className='ml-auto flex items-center gap-1'>
                    {rightItems.map(renderItem)}
                  </div>
                )}
              </>
            );
          })()}
        </nav>
      )}
    </div>
  );
}
