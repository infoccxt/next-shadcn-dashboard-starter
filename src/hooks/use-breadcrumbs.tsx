'use client';

import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';
import { navGroups } from '@/config/nav-config';

type BreadcrumbItem = {
  title: string;
  link: string;
};

export function useBreadcrumbs() {
  const pathname = usePathname();
  const { t } = useI18n();

  const breadcrumbs = useMemo(() => {
    const items: BreadcrumbItem[] = [];

    for (const group of navGroups) {
      for (const navItem of group.items) {
        if (pathname.startsWith(navItem.url)) {
          items.push({
            title: navItem.label ? t(navItem.label) : navItem.title,
            link: navItem.url
          });

          if (pathname !== navItem.url) {
            const segments = pathname
              .replace(navItem.url, '')
              .split('/')
              .filter(Boolean);

            for (let i = 0; i < segments.length; i++) {
              const segment = segments[i];
              const path =
                navItem.url + '/' + segments.slice(0, i + 1).join('/');

              let title = segment;
              if (segment === 'new') {
                title = t('breadcrumbs.new', '新建');
              } else if (segment === 'object-types') {
                title = t('ontology.objectTypes.title', '对象类型');
              } else if (segment === 'properties') {
                title = t('ontology.properties.title', '属性');
              } else if (segment === 'link-types') {
                title = t('ontology.linkTypes.title', '链接类型');
              } else if (segment === 'action-types') {
                title = t('ontology.actionTypes.title', '动作类型');
              } else if (segment === 'functions') {
                title = t('ontology.functions.title', '函数');
              } else {
                title = segment.charAt(0).toUpperCase() + segment.slice(1);
              }

              items.push({ title, link: path });
            }
          }

          return items;
        }
      }
    }

    return items;
  }, [pathname, t]);

  return breadcrumbs;
}
