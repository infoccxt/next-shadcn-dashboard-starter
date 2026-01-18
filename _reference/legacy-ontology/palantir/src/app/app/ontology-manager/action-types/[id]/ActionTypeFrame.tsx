'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import {
  BoltIcon,
  ChartBarIcon,
  ClockIcon,
  RectangleGroupIcon,
  AdjustmentsHorizontalIcon,
  DocumentTextIcon,
  Squares2X2Icon,
  ShieldCheckIcon,
  SparklesIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { OntologyDetailHeader } from '@/components/ontology-manager/DetailHeader';

function titleFromId(id: string) {
  if (id === 'gena-modify-issue-priority')
    return '[Gena] Modify Issue Priority';
  if (id === 'gena-create-issue') return '[Gena] Create Issue';
  if (id === 'gena-delete-issue') return '[Gena] Delete Issue';
  return id
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase())
    .trim();
}

const navItems = [
  {
    hrefSuffix: 'overview',
    label: '概览',
    icon: RectangleGroupIcon,
    disabled: false
  },
  {
    hrefSuffix: 'rules',
    label: '规则',
    icon: AdjustmentsHorizontalIcon,
    disabled: false
  },
  {
    hrefSuffix: 'form',
    label: '表单',
    icon: DocumentTextIcon,
    disabled: false
  },
  {
    hrefSuffix: 'form2',
    label: '表单2',
    icon: DocumentTextIcon,
    disabled: false
  },
  {
    hrefSuffix: 'capabilities',
    label: '功能',
    icon: Squares2X2Icon,
    disabled: true
  },
  {
    hrefSuffix: 'automations',
    label: '自动化',
    icon: SparklesIcon,
    disabled: true
  },
  {
    hrefSuffix: 'security',
    label: '安全性',
    icon: ShieldCheckIcon,
    disabled: false
  },
  { hrefSuffix: 'usage', label: '用量', icon: ChartBarIcon, disabled: true },
  { hrefSuffix: 'history', label: '历史', icon: ClockIcon, disabled: true }
] as const;

export function ActionTypeFrame({
  id,
  children
}: {
  id: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const title = titleFromId(id);

  const tabs = navItems.map((item) => {
    const href = `/app/ontology-manager/action-types/${id}/${item.hrefSuffix}`;
    const isDisabled = Boolean(item.disabled);
    return {
      id: item.hrefSuffix,
      label: item.label,
      icon: item.icon,
      href: isDisabled ? undefined : href,
      active:
        !isDisabled && (pathname === href || pathname.startsWith(`${href}/`)),
      disabled: isDisabled
    };
  });

  return (
    <div className='-mx-4 -my-4 min-h-[calc(100vh-7rem)] rounded-xl border border-slate-200 bg-white shadow-sm md:-mx-6 md:-my-6'>
      <OntologyDetailHeader
        breadcrumbs={[
          { label: '本体', href: '/app/ontology-manager' },
          { label: 'Action Types', href: '/app/ontology-manager#action-types' },
          { label: title }
        ]}
        title={title}
        subtitle={id}
        icon={<BoltIcon className='h-5 w-5 text-slate-600' />}
        statusIcon={<CheckCircleIcon className='h-4 w-4 text-green-600' />}
        navItems={tabs}
      />

      <section className='bg-slate-50'>
        <div className='mx-auto w-full max-w-none px-6 py-6'>{children}</div>
      </section>
    </div>
  );
}
