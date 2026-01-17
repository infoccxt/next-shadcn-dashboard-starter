'use client';

import { cn } from '@/lib/utils';

export type RelationshipType =
  | 'OneToOne'
  | 'OneToMany'
  | 'ManyToOne'
  | 'ManyToMany';

interface RelationshipVisualIconProps {
  type: string;
  className?: string;
}

export function RelationshipVisualIcon({
  type,
  className
}: RelationshipVisualIconProps) {
  const normalizedType = type.replace(/\s+/g, '') as RelationshipType;

  const baseClasses = cn('h-5 w-5 text-muted-foreground', className);

  if (normalizedType === 'ManyToMany') {
    return (
      <svg
        className={baseClasses}
        viewBox='0 0 20 20'
        fill='none'
        aria-hidden='true'
      >
        <circle cx='4' cy='6' r='2' fill='currentColor' />
        <circle cx='4' cy='14' r='2' fill='currentColor' />
        <circle cx='16' cy='6' r='2' fill='currentColor' />
        <circle cx='16' cy='14' r='2' fill='currentColor' />
        <line
          x1='6.5'
          y1='6'
          x2='13.5'
          y2='14'
          stroke='currentColor'
          strokeWidth='1.4'
        />
        <line
          x1='6.5'
          y1='14'
          x2='13.5'
          y2='6'
          stroke='currentColor'
          strokeWidth='1.4'
        />
      </svg>
    );
  }

  if (normalizedType === 'ManyToOne') {
    return (
      <svg
        className={baseClasses}
        viewBox='0 0 20 20'
        fill='none'
        aria-hidden='true'
      >
        <circle cx='4' cy='6' r='2' fill='currentColor' />
        <circle cx='4' cy='14' r='2' fill='currentColor' />
        <circle cx='16' cy='10' r='2' fill='currentColor' />
        <line
          x1='6.5'
          y1='6'
          x2='13.5'
          y2='10'
          stroke='currentColor'
          strokeWidth='1.4'
        />
        <line
          x1='6.5'
          y1='14'
          x2='13.5'
          y2='10'
          stroke='currentColor'
          strokeWidth='1.4'
        />
      </svg>
    );
  }

  if (normalizedType === 'OneToMany') {
    return (
      <svg
        className={baseClasses}
        viewBox='0 0 20 20'
        fill='none'
        aria-hidden='true'
      >
        <circle cx='4' cy='10' r='2' fill='currentColor' />
        <circle cx='16' cy='6' r='2' fill='currentColor' />
        <circle cx='16' cy='14' r='2' fill='currentColor' />
        <line
          x1='6.5'
          y1='10'
          x2='13.5'
          y2='6'
          stroke='currentColor'
          strokeWidth='1.4'
        />
        <line
          x1='6.5'
          y1='10'
          x2='13.5'
          y2='14'
          stroke='currentColor'
          strokeWidth='1.4'
        />
      </svg>
    );
  }

  return (
    <svg
      className={baseClasses}
      viewBox='0 0 20 20'
      fill='none'
      aria-hidden='true'
    >
      <circle cx='4' cy='10' r='2' fill='currentColor' />
      <circle cx='16' cy='10' r='2' fill='currentColor' />
      <line
        x1='6.5'
        y1='10'
        x2='13.5'
        y2='10'
        stroke='currentColor'
        strokeWidth='1.4'
        strokeLinecap='round'
      />
    </svg>
  );
}
