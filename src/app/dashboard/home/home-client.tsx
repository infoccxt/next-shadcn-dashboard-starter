'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AcademicCapIcon,
  BoltIcon,
  CircleStackIcon,
  CubeIcon,
  LinkIcon,
  FolderIcon,
  CodeBracketIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';

type FileItem = {
  name: string;
  type:
    | 'object-type'
    | 'link-type'
    | 'action-type'
    | 'pipeline'
    | 'data-connection';
  updated: string;
  href: string;
};

const recentItems: FileItem[] = [
  {
    name: '[Gena] Issue',
    type: 'object-type',
    updated: 'about 1 hour ago',
    href: '/dashboard/ontology/object-types/gena-issue'
  },
  {
    name: '[Gena] Create Issue',
    type: 'action-type',
    updated: 'about 2 hours ago',
    href: '/dashboard/ontology/action-types/gena-create-issue'
  },
  {
    name: '[Gena] Issue → Ride',
    type: 'link-type',
    updated: 'about 2 hours ago',
    href: '/dashboard/ontology/link-types/gena-issue-to-ride'
  },
  {
    name: 'Customer',
    type: 'object-type',
    updated: 'about 3 hours ago',
    href: '/dashboard/ontology/object-types/customer'
  },
  {
    name: '[Gena] Modify Issue Priority',
    type: 'action-type',
    updated: 'about 4 hours ago',
    href: '/dashboard/ontology/action-types/gena-modify-issue-priority'
  }
];

type Project = {
  id: string;
  name: string;
  description?: string;
  lastModified: string;
};

const projects: Project[] = [
  {
    id: 'learning-project',
    name: 'Learning',
    description: 'Training project for AIP workflow exercises',
    lastModified: 'Dec 21, 2025, 9:10 AM'
  },
  {
    id: 'gena-applied',
    name: '[Gena] Applied Notional Project',
    description: 'Applied notional data management project',
    lastModified: 'Nov 13, 2024, 11:02 AM'
  },
  {
    id: 'data-analytics',
    name: 'Data Analytics Project',
    description: 'Enterprise data analytics and reporting',
    lastModified: 'Nov 12, 2024, 3:45 PM'
  },
  {
    id: 'customer-insights',
    name: 'Customer Insights',
    description: 'Customer behavior and segmentation analysis',
    lastModified: 'Nov 11, 2024, 9:30 AM'
  }
];

type FeatureCard = {
  key: string;
  icon: typeof CubeIcon;
  color: string;
  title: {
    en: string;
    zh: string;
  };
  description: {
    en: string;
    zh: string;
  };
  href: string;
};

const featureCards: FeatureCard[] = [
  {
    key: 'data-connection',
    title: {
      en: 'Data Connection',
      zh: '数据连接'
    },
    description: {
      en: 'Integrate data scattered across different systems as the source of business facts.',
      zh: '将分散在不同系统中的数据统一接入，作为业务事实的来源。'
    },
    icon: CircleStackIcon,
    color: 'bg-primary/10 text-primary ring-primary/20',
    href: '/dashboard/product'
  },
  {
    key: 'create-ontology',
    title: {
      en: 'Create Business Ontology',
      zh: '创建业务本体'
    },
    description: {
      en: 'Abstract core business concepts and establish a unified, stable semantic framework.',
      zh: '抽象真实业务中的核心概念，建立统一、稳定的业务语义框架。'
    },
    icon: AcademicCapIcon,
    color: 'bg-success/10 text-success ring-success/20',
    href: '/dashboard/ontology/object-types'
  },
  {
    key: 'object-types',
    title: {
      en: 'Object Type Definition',
      zh: '对象类型定义'
    },
    description: {
      en: 'Clarify what objects exist in the business, along with their definition boundaries and identification methods.',
      zh: '明确业务中有哪些对象，以及每类对象的定义边界和识别方式。'
    },
    icon: CubeIcon,
    color: 'bg-info/10 text-info ring-info/20',
    href: '/dashboard/ontology/object-types'
  },
  {
    key: 'relationship-modeling',
    title: {
      en: 'Relationship Modeling',
      zh: '关系建模'
    },
    description: {
      en: 'Describe how different objects relate to each other, forming a clear and understandable business structure.',
      zh: '描述不同对象之间如何关联，形成清晰、可理解的业务结构。'
    },
    icon: LinkIcon,
    color: 'bg-warning/10 text-warning ring-warning/20',
    href: '/dashboard/ontology/link-types'
  },
  {
    key: 'function-writing',
    title: {
      en: 'Function Writing',
      zh: '函数编写'
    },
    description: {
      en: 'Solidify business rules and computational logic into reusable semantic capabilities.',
      zh: '将业务规则和计算逻辑固化为可复用的语义能力。'
    },
    icon: CodeBracketIcon,
    color: 'bg-primary/10 text-primary ring-primary/20',
    href: '/dashboard/ontology/functions'
  },
  {
    key: 'action-modeling',
    title: {
      en: 'Action Modeling',
      zh: '行动建模'
    },
    description: {
      en: 'Define business operations that can be performed based on objects and relationships to support real business workflows.',
      zh: '定义可以基于对象和关系执行的业务操作，支持真实业务流转。'
    },
    icon: BoltIcon,
    color: 'bg-destructive/10 text-destructive ring-destructive/20',
    href: '/dashboard/ontology/action-types'
  }
];

type TFunction = (en: string, zh: string) => string;

function translateTime(timeStr: string, t: TFunction) {
  const timeMap: Record<string, string> = {
    'about 1 hour ago': t('about 1 hour ago', '约 1 小时前'),
    'about 2 hours ago': t('about 2 hours ago', '约 2 小时前'),
    'about 3 hours ago': t('about 3 hours ago', '约 3 小时前'),
    'about 4 hours ago': t('about 4 hours ago', '约 4 小时前'),
    'about 5 hours ago': t('about 5 hours ago', '约 5 小时前'),
    'about 6 hours ago': t('about 6 hours ago', '约 6 小时前'),
    'about 1 day ago': t('about 1 day ago', '约 1 天前'),
    'about 2 days ago': t('about 2 days ago', '约 2 天前'),
    'about 3 days ago': t('about 3 days ago', '约 3 天前'),
    'about 1 week ago': t('about 1 week ago', '约 1 周前')
  };
  return timeMap[timeStr] || timeStr;
}

function getFileIcon(type: FileItem['type']) {
  switch (type) {
    case 'object-type':
      return <CubeIcon className='text-primary h-4 w-4' />;
    case 'action-type':
      return <BoltIcon className='text-warning h-4 w-4' />;
    case 'link-type':
      return <LinkIcon className='text-success h-4 w-4' />;
    case 'pipeline':
      return <AcademicCapIcon className='text-success h-4 w-4' />;
    case 'data-connection':
      return <BoltIcon className='text-warning h-4 w-4' />;
    default:
      return <CircleStackIcon className='text-muted-foreground h-4 w-4' />;
  }
}

function getFileBgColor(type: FileItem['type']) {
  switch (type) {
    case 'object-type':
      return 'bg-primary/10';
    case 'action-type':
      return 'bg-warning/10';
    case 'link-type':
      return 'bg-success/10';
    case 'pipeline':
      return 'bg-success/10';
    case 'data-connection':
      return 'bg-warning/10';
    default:
      return 'bg-muted';
  }
}

type TabType = 'files' | 'projects';

export default function HomeClient() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<TabType>('files');

  return (
    <div className='space-y-8'>
      <section className='grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-6'>
        {featureCards.map((card, index) => (
          <Link key={card.key} href={card.href} className='group'>
            <Card className='hover:border-primary/40 h-full transition-all duration-200 hover:shadow-md'>
              <CardHeader>
                <div className='mb-3 flex items-center justify-between'>
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ring-1 transition-transform duration-200 group-hover:scale-110 ${card.color}`}
                  >
                    <card.icon className='h-5 w-5' aria-hidden='true' />
                  </div>
                  <span className='text-muted-foreground text-xs font-semibold'>
                    {index + 1}
                  </span>
                </div>
                <CardTitle className='text-sm'>
                  {t(card.title.en, card.title.zh)}
                </CardTitle>
                <CardDescription className='text-xs leading-relaxed'>
                  {t(card.description.en, card.description.zh)}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </section>

      <section className='grid gap-6 lg:grid-cols-1'>
        <div className='space-y-4'>
          <Card className='flex max-h-[480px] flex-col overflow-hidden'>
            <div className='border-border bg-muted/50 flex flex-shrink-0 items-center justify-between border-b px-6 py-4'>
              <div className='flex items-center gap-6 text-sm font-medium'>
                <button
                  onClick={() => setActiveTab('files')}
                  className={`pb-2 transition-colors ${
                    activeTab === 'files'
                      ? 'border-primary text-foreground border-b-2 font-semibold'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {t('Recent', '最近')}
                </button>
                <button
                  onClick={() => setActiveTab('projects')}
                  className={`pb-2 transition-colors ${
                    activeTab === 'projects'
                      ? 'border-primary text-foreground border-b-2 font-semibold'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {t('Projects', '项目')}
                </button>
              </div>
              <Button
                variant='ghost'
                size='sm'
                className='hidden md:inline-flex'
              >
                {t('View all', '查看全部')}
              </Button>
            </div>

            {activeTab === 'projects' ? (
              <div className='border-border bg-muted/50 text-muted-foreground grid flex-shrink-0 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] border-b px-6 py-3 text-xs font-semibold tracking-wider uppercase'>
                <span>{t('PROJECT NAME', '项目名称')}</span>
                <span className='text-right'>
                  {t('LAST MODIFIED', '最后修改')}
                </span>
              </div>
            ) : (
              <div className='border-border bg-muted/50 text-muted-foreground grid flex-shrink-0 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] border-b px-6 py-3 text-xs font-semibold tracking-wider uppercase'>
                <span>{t('FILE NAME', '文件名')}</span>
                <span className='text-right'>
                  {t('LAST UPDATED', '最近更新')}
                </span>
              </div>
            )}

            <div className='divide-border min-h-0 flex-1 divide-y overflow-y-auto'>
              {activeTab === 'files' && (
                <>
                  {recentItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className='hover:bg-muted/60 flex w-full items-center justify-between px-6 py-4 text-left text-sm no-underline transition-colors hover:no-underline'
                    >
                      <div className='flex min-w-0 items-center gap-3'>
                        <div
                          className={`flex h-7 w-7 items-center justify-center rounded-md ${getFileBgColor(item.type)}`}
                        >
                          {getFileIcon(item.type)}
                        </div>
                        <div className='min-w-0'>
                          <p className='text-foreground truncate font-medium'>
                            {item.name}
                          </p>
                        </div>
                      </div>
                      <p className='text-muted-foreground ml-4 shrink-0 text-[11px]'>
                        {translateTime(item.updated, t)}
                      </p>
                    </Link>
                  ))}
                </>
              )}

              {activeTab === 'projects' && (
                <>
                  {projects.map((project) => (
                    <Link
                      key={project.id}
                      href={`/dashboard/product/${project.id}`}
                      className='hover:bg-muted/60 flex w-full items-center justify-between px-6 py-4 text-left text-sm no-underline transition-colors hover:no-underline'
                    >
                      <div className='flex min-w-0 items-center gap-3'>
                        <div className='bg-muted flex h-7 w-7 items-center justify-center rounded-md'>
                          <FolderIcon className='text-muted-foreground h-4 w-4' />
                        </div>
                        <div className='min-w-0'>
                          <p className='text-foreground truncate font-medium'>
                            {project.name}
                          </p>
                          {project.description && (
                            <p className='text-muted-foreground mt-0.5 truncate text-[11px]'>
                              {project.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <p className='text-muted-foreground ml-4 shrink-0 text-[11px]'>
                        {project.lastModified}
                      </p>
                    </Link>
                  ))}
                </>
              )}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
