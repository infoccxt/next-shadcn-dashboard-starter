'use client';

import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';

type BreadcrumbItem = {
  title: string;
  link: string;
};

export function useBreadcrumbs() {
  const pathname = usePathname();
  const { t } = useI18n();

  const breadcrumbs = useMemo(() => {
    const routeMapping: Record<string, BreadcrumbItem[]> = {
      '/dashboard': [{ title: t('breadcrumbs.home'), link: '/dashboard' }],
      '/dashboard/overview': [
        { title: t('breadcrumbs.home'), link: '/dashboard' },
        { title: t('breadcrumbs.template'), link: '/dashboard/overview' }
      ],
      '/dashboard/product': [
        { title: t('breadcrumbs.home'), link: '/dashboard' },
        { title: t('breadcrumbs.template'), link: '/dashboard/product' }
      ],
      '/dashboard/product/new': [
        { title: t('breadcrumbs.home'), link: '/dashboard' },
        { title: t('breadcrumbs.template'), link: '/dashboard/product' }
      ]
    };

    // Check if we have a custom mapping for this exact path
    if (routeMapping[pathname]) {
      return routeMapping[pathname];
    }

    // Generic handling for template detail routes
    if (pathname.startsWith('/dashboard/product/')) {
      return routeMapping['/dashboard/product/new'];
    }

    // If no exact match, fall back to generating breadcrumbs from the path
    const segments = pathname.split('/').filter(Boolean);
    return segments.map((segment, index) => {
      const path = `/${segments.slice(0, index + 1).join('/')}`;
      return {
        title:
          segment === 'dashboard'
            ? t('breadcrumbs.home')
            : segment.charAt(0).toUpperCase() + segment.slice(1),
        link: path
      };
    });
  }, [pathname, t]);

  return breadcrumbs;
}
