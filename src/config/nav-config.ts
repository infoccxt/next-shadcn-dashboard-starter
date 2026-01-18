import { NavItem } from '@/types';

/**
 * Navigation configuration with RBAC support
 *
 * This configuration is used for both the sidebar navigation and Cmd+K bar.
 *
 * RBAC Access Control:
 * Each navigation item can have an `access` property that controls visibility
 * based on permissions, plans, features, roles, and organization context.
 *
 * Examples:
 *
 * 1. Require organization:
 *    access: { requireOrg: true }
 *
 * 2. Require specific permission:
 *    access: { requireOrg: true, permission: 'org:teams:manage' }
 *
 * 3. Require specific plan:
 *    access: { plan: 'pro' }
 *
 * 4. Require specific feature:
 *    access: { feature: 'premium_access' }
 *
 * 5. Require specific role:
 *    access: { role: 'admin' }
 *
 * 6. Multiple conditions (all must be true):
 *    access: { requireOrg: true, permission: 'org:teams:manage', plan: 'pro' }
 *
 * Note: The `visible` function is deprecated but still supported for backward compatibility.
 * Use the `access` property for new items.
 */
export type NavGroup = {
  key: 'business' | 'templates';
  titleKey: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    key: 'business',
    titleKey: 'sidebar.business',
    items: [
      {
        title: 'Home',
        label: 'sidebar.home',
        url: '/dashboard/overview',
        icon: 'dashboard',
        isActive: false
      },
      {
        title: 'Ontology',
        label: 'sidebar.ontology',
        url: '/dashboard/ontology/object-types',
        icon: 'dashboard',
        isActive: false
      },
      {
        title: 'Data Connection',
        label: 'sidebar.dataConnection',
        url: '/dashboard/home',
        icon: 'dashboard',
        isActive: false
      }
    ]
  },
  {
    key: 'templates',
    titleKey: 'sidebar.templates',
    items: [
      {
        title: 'Overview',
        label: 'sidebar.overview',
        url: '/dashboard/overview',
        icon: 'dashboard',
        isActive: false,
        shortcut: ['d', 'd'],
        items: []
      },
      {
        title: 'Product',
        label: 'sidebar.product',
        url: '/dashboard/product',
        icon: 'product',
        shortcut: ['p', 'p'],
        isActive: false
      }
    ]
  }
];

export const navItems: NavItem[] = navGroups.flatMap((group) => group.items);
