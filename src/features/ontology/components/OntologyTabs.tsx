'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/components/shared/i18n-provider';
import {
  HomeIcon,
  CubeIcon,
  RectangleGroupIcon,
  LinkIcon,
  BoltIcon,
  CodeBracketIcon
} from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  {
    id: 'home',
    labelKey: 'Home',
    defaultLabel: '首页',
    href: '/dashboard/ontology/home',
    icon: HomeIcon
  },
  {
    id: 'object-types',
    labelKey: 'Object types',
    defaultLabel: '对象类型',
    href: '/dashboard/ontology/object-types',
    icon: CubeIcon
  },
  {
    id: 'properties',
    labelKey: 'Properties',
    defaultLabel: '属性',
    href: '/dashboard/ontology/properties',
    icon: RectangleGroupIcon
  },
  {
    id: 'link-types',
    labelKey: 'Link types',
    defaultLabel: '链接类型',
    href: '/dashboard/ontology/link-types',
    icon: LinkIcon
  },
  {
    id: 'action-types',
    labelKey: 'Action types',
    defaultLabel: '动作类型',
    href: '/dashboard/ontology/action-types',
    icon: BoltIcon
  },
  {
    id: 'functions',
    labelKey: 'Functions',
    defaultLabel: '函数',
    href: '/dashboard/ontology/functions',
    icon: CodeBracketIcon
  }
];

export type OntologyNavCounts = Partial<
  Record<(typeof NAV_ITEMS)[number]['id'], number>
>;

export function OntologyNav({ counts }: { counts?: OntologyNavCounts }) {
  const { t } = useI18n();
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname.startsWith(href);
  };

  return (
    <nav className='bg-card border-border flex w-56 flex-col gap-1 rounded-lg border p-3'>
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        const count = counts?.[item.id];
        return (
          <Link
            key={item.id}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            )}
          >
            <Icon className='h-4 w-4' />
            {t(item.labelKey, item.defaultLabel)}
            {typeof count === 'number' ? (
              <span
                className={cn(
                  'ml-auto text-xs tabular-nums',
                  active ? 'text-foreground' : 'text-muted-foreground'
                )}
              >
                {count}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

export { OntologyNav as OntologyTabs };
