'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AcademicCapIcon,
  ArrowRightIcon,
  BoltIcon,
  MagnifyingGlassIcon,
  Squares2X2Icon,
  UsersIcon,
  CubeIcon,
  LinkIcon,
  FolderIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import { Button } from '@/components/ui/Button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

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
    href: '/app/ontology-manager/object-types/gena-issue'
  },
  {
    name: '[Gena] Create Issue',
    type: 'action-type',
    updated: 'about 2 hours ago',
    href: '/app/ontology-manager/action-types/gena-create-issue'
  },
  {
    name: '[Gena] Issue → Ride',
    type: 'link-type',
    updated: 'about 2 hours ago',
    href: '/app/ontology-manager/link-types/gena-issue-to-ride'
  },
  {
    name: 'Customer',
    type: 'object-type',
    updated: 'about 3 hours ago',
    href: '/app/ontology-manager/object-types/customer'
  },
  {
    name: '[Gena] Modify Issue Priority',
    type: 'action-type',
    updated: 'about 4 hours ago',
    href: '/app/ontology-manager/action-types/gena-modify-issue-priority'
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

type RecommendedApp = {
  key: string;
  icon: typeof Squares2X2Icon;
  color: string;
  name: {
    en: string;
    zh: string;
  };
  description: {
    en: string;
    zh: string;
  };
  href: string;
};

const recommendedApps: RecommendedApp[] = [
  {
    key: 'ontology-manager',
    name: {
      en: 'Ontology Manager',
      zh: 'Ontology Manager'
    },
    description: {
      en: 'Model enterprise objects and relationships',
      zh: '统一建模企业对象与关系'
    },
    icon: UsersIcon,
    color: 'bg-primary/10 text-primary ring-primary/20',
    href: '/app/ontology-manager'
  },
  {
    key: 'projects-files',
    name: {
      en: 'Projects & files',
      zh: '项目与文件'
    },
    description: {
      en: 'Browse projects, notebooks, and pipelines',
      zh: '浏览项目、Notebook 与 Pipeline'
    },
    icon: Squares2X2Icon,
    color: 'bg-secondary text-secondary-foreground ring-border',
    href: '/app/projects'
  },
  {
    key: 'data-connection',
    name: {
      en: 'Data Connection',
      zh: '数据连接'
    },
    description: {
      en: 'Connect databases and object storage',
      zh: '连接数据库与对象存储'
    },
    icon: BoltIcon,
    color: 'bg-amber-500/10 text-amber-700 ring-amber-500/20',
    href: '/app/projects/data-connection'
  },
  {
    key: 'pipeline-builder',
    name: {
      en: 'Pipeline Builder',
      zh: 'Pipeline Builder'
    },
    description: {
      en: 'Orchestrate end-to-end data and AI workflows',
      zh: '编排端到端数据与 AI 流程'
    },
    icon: AcademicCapIcon,
    color: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20',
    href: '/app/projects'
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
      return <BoltIcon className='h-4 w-4 text-amber-600' />;
    case 'link-type':
      return <LinkIcon className='h-4 w-4 text-emerald-600' />;
    case 'pipeline':
      return <AcademicCapIcon className='h-4 w-4 text-emerald-600' />;
    case 'data-connection':
      return <BoltIcon className='h-4 w-4 text-amber-600' />;
    default:
      return <Squares2X2Icon className='text-muted-foreground h-4 w-4' />;
  }
}

function getFileBgColor(type: FileItem['type']) {
  switch (type) {
    case 'object-type':
      return 'bg-primary/10';
    case 'action-type':
      return 'bg-amber-500/10';
    case 'link-type':
      return 'bg-emerald-500/10';
    case 'pipeline':
      return 'bg-emerald-500/10';
    case 'data-connection':
      return 'bg-amber-500/10';
    default:
      return 'bg-muted';
  }
}

type TabType = 'files' | 'projects';

export default function AppHomePage() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<TabType>('files');

  return (
    <div className='space-y-8'>
      {/* Top welcome + search section */}
      <section className='border-border/70 from-background via-muted/60 to-muted rounded-2xl border bg-gradient-to-br px-6 py-6 shadow-sm md:px-8 md:py-8'>
        <div className='flex flex-col gap-4 md:flex-row md:items-start md:justify-between'>
          <div>
            <h1 className='text-foreground text-2xl font-semibold'>
              {t('Welcome back, {name}', '欢迎回来，{name}').replace(
                '{name}',
                'Gena'
              )}
            </h1>
            <p className='text-muted-foreground mt-1 text-xs'>
              {t(
                'Search, explore, and launch your enterprise data & AI projects.',
                '搜索、浏览并启动你的企业数据项目与 AI 应用。'
              )}
            </p>
          </div>
        </div>

        <div className='mt-4 flex flex-col gap-3 md:mt-5 md:flex-row md:items-center'>
          <div className='relative flex-1'>
            <span className='text-muted-foreground pointer-events-none absolute inset-y-0 left-3 flex items-center'>
              <MagnifyingGlassIcon className='h-4 w-4' aria-hidden='true' />
            </span>
            <Input
              type='search'
              placeholder={t(
                'Search for anything in your enterprise',
                '搜索企业中的任何内容'
              )}
              className='border-input bg-background/90 rounded-full pl-9 text-sm shadow-sm'
            />
            <div className='text-muted-foreground pointer-events-none absolute inset-y-0 right-3 hidden items-center gap-1 text-[11px] md:flex'>
              <span className='border-border bg-background/80 inline-flex items-center rounded-md border px-1.5 py-0.5 font-medium'>
                ⌘J
              </span>
              <span>{t('Open global search', '打开全局搜索')}</span>
            </div>
          </div>
        </div>

        <div className='mt-6 grid gap-4 md:grid-cols-3'>
          <Card className='flex flex-col justify-between'>
            <CardHeader className='pb-3'>
              <CardTitle className='text-base'>
                {t('Get started', '快速上手')}
              </CardTitle>
              <CardDescription className='text-xs'>
                {t(
                  'Learn the basics and build your first end-to-end pipeline.',
                  '学习基础概念并完成你的第一个端到端 Pipeline。'
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className='flex flex-wrap items-center gap-2'>
              <Button variant='primary' size='sm' className='rounded-full'>
                {t('Start speedrun', '开始快速上手')}
                <ArrowRightIcon
                  className='ml-1 h-3.5 w-3.5'
                  aria-hidden='true'
                />
              </Button>
              <Button variant='ghost' size='sm' className='text-xs'>
                {t('View training tracks', '查看培训路径')}
              </Button>
            </CardContent>
          </Card>

          <Card className='flex flex-col justify-between'>
            <CardHeader className='pb-3'>
              <CardTitle className='text-base'>
                {t('Install examples', '安装示例')}
              </CardTitle>
              <CardDescription className='text-xs'>
                {t(
                  'Install curated examples to jump-start common data & AI workflows.',
                  '安装官方示例以加速常见 AI 与数据工作流的搭建。'
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant='secondary' size='sm' className='rounded-full'>
                {t('Install', '安装')}
                <ArrowRightIcon
                  className='ml-1 h-3.5 w-3.5'
                  aria-hidden='true'
                />
              </Button>
            </CardContent>
          </Card>

          <Card className='flex flex-col justify-between'>
            <CardHeader className='pb-3'>
              <CardTitle className='text-base'>
                {t('Join developer community', '加入开发者社区')}
              </CardTitle>
              <CardDescription className='text-xs'>
                {t(
                  'Connect with other developers, share templates and plugins, and get help.',
                  '与开发者交流最佳实践、模板与插件，并获得支持与灵感。'
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant='secondary' size='sm' className='rounded-full'>
                {t('Join', '加入')}
                <ArrowRightIcon
                  className='ml-1 h-3.5 w-3.5'
                  aria-hidden='true'
                />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main workspace: recent items & recommended applications */}
      <section className='grid gap-6 lg:grid-cols-3'>
        {/* Recent files / projects */}
        <div className='space-y-4 lg:col-span-2'>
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

            {/* Table Headers */}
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

            {/* Content */}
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
                      href={`/app/projects/${project.id}`}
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

        {/* Right column: recommended applications & help */}
        <div className='space-y-4'>
          <Card>
            <CardHeader className='pb-3'>
              <div className='flex items-center justify-between'>
                <CardTitle className='text-sm'>
                  {t('Recommended applications', '推荐应用')}
                </CardTitle>
                <Button variant='ghost' size='sm' className='text-xs'>
                  {t('View all', '查看全部')}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-2 gap-3'>
                {recommendedApps.map((app) => (
                  <Link
                    key={app.key}
                    href={app.href}
                    className='border-border bg-muted/40 hover:border-primary/40 hover:bg-primary/5 flex flex-col items-start gap-2 rounded-lg border p-3 text-left no-underline transition-all hover:no-underline'
                  >
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-semibold ring-1 ${app.color}`}
                    >
                      <app.icon className='h-4 w-4' aria-hidden='true' />
                    </div>
                    <p className='text-foreground text-xs font-semibold'>
                      {t(app.name.en, app.name.zh)}
                    </p>
                    <p className='text-muted-foreground text-[11px] leading-relaxed'>
                      {t(app.description.en, app.description.zh)}
                    </p>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className='flex items-center justify-between gap-4 p-6'>
              <div className='flex-1'>
                <p className='text-foreground text-sm font-semibold'>
                  {t('Have a question?', '遇到问题？')}
                </p>
                <p className='text-muted-foreground mt-1.5 text-xs'>
                  {t(
                    'Use your personal AI assistant to quickly find docs and examples.',
                    '使用你的专属 AI 助手，快速找到文档与示例。'
                  )}
                </p>
              </div>
              <Button
                variant='secondary'
                size='sm'
                className='shrink-0 rounded-full'
              >
                {t('Open AI Assist', '打开 AI 助手')}
                <ArrowRightIcon
                  className='ml-1 h-3.5 w-3.5'
                  aria-hidden='true'
                />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
