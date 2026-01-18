'use client';

import type { ReactNode } from 'react';
import { useEffect, useState, useTransition } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Boxes,
  Plug,
  SlidersHorizontal,
  Link2,
  Zap,
  Code2,
  Star,
  Plus,
  ChevronsLeft,
  Network
} from 'lucide-react';
import { useI18n } from '@/components/layout/LanguageProvider';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';

type AppShellProps = {
  children: ReactNode;
};

type LocalizedLabel = {
  en: string;
  zh: string;
};

type NavItem = {
  href: string;
  label: LocalizedLabel;
  disabled?: boolean;
  hash?: string;
  icon?: (active: boolean) => ReactNode;
};

// 可定制的快捷入口：未来可以从用户配置 / 服务端加载
const pinnedNavItems: NavItem[] = [
  {
    href: '/app/ontology-manager',
    label: { en: 'Object types', zh: '对象类型' },
    hash: 'object-types',
    icon: (active) => (
      <Boxes
        className={`h-4 w-4 ${active ? 'text-primary-foreground' : 'text-sidebar-foreground/50'}`}
        aria-hidden='true'
      />
    )
  },
  {
    href: '/app/ontology-manager',
    label: { en: 'Properties', zh: '属性' },
    hash: 'properties',
    icon: (active) => (
      <SlidersHorizontal
        className={`h-4 w-4 ${active ? 'text-primary-foreground' : 'text-sidebar-foreground/50'}`}
        aria-hidden='true'
      />
    )
  },
  {
    href: '/app/ontology-manager',
    label: { en: 'Link types', zh: '链接类型' },
    hash: 'link-types',
    icon: (active) => (
      <Link2
        className={`h-4 w-4 ${active ? 'text-primary-foreground' : 'text-sidebar-foreground/50'}`}
        aria-hidden='true'
      />
    )
  },
  {
    href: '/app/ontology-manager',
    label: { en: 'Action types', zh: '动作类型' },
    hash: 'action-types',
    icon: (active) => (
      <Zap
        className={`h-4 w-4 ${active ? 'text-primary-foreground' : 'text-sidebar-foreground/50'}`}
        aria-hidden='true'
      />
    )
  },
  {
    href: '/app/ontology-manager',
    label: { en: 'Functions', zh: '函数' },
    hash: 'functions',
    icon: (active) => (
      <Code2
        className={`h-4 w-4 ${active ? 'text-primary-foreground' : 'text-sidebar-foreground/50'}`}
        aria-hidden='true'
      />
    )
  }
];

// 主导航：产品信息架构
const mainNavItems: NavItem[] = [
  {
    href: '/app/ontology-manager',
    label: { en: 'Ontology Manager', zh: '本体管理' },
    icon: (active) => (
      <Network
        className={`h-5 w-5 ${active ? 'text-primary-foreground' : 'text-sidebar-foreground/60'}`}
        aria-hidden='true'
      />
    )
  },
  {
    href: '/app/projects/data-connection',
    label: { en: 'Data connection', zh: '数据连接' },
    icon: (active) => (
      <Plug
        className={`h-5 w-5 ${active ? 'text-primary-foreground' : 'text-sidebar-foreground/60'}`}
        aria-hidden='true'
      />
    )
  }
];

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [, startTransition] = useTransition();
  const [hash, setHash] = useState<string>('');
  const [customShortcuts, setCustomShortcuts] = useState<NavItem[]>([]);
  const { t } = useI18n();

  useEffect(() => {
    const updateHash = () => {
      if (typeof window === 'undefined') return;
      setHash(window.location.hash || '');
    };

    updateHash();
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targets = [
      '/app',
      '/app/ontology-manager',
      '/app/projects',
      '/app/object-explorer'
    ];
    const prefetch = () => {
      targets.forEach((href) => router.prefetch(href));
    };
    const idle = (
      window as Window & {
        requestIdleCallback?: (cb: () => void) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;
    if (idle) {
      const id = idle(prefetch);
      return () =>
        (
          window as Window & { cancelIdleCallback?: (id: number) => void }
        ).cancelIdleCallback?.(id);
    }
    const timeoutId = window.setTimeout(prefetch, 200);
    return () => window.clearTimeout(timeoutId);
  }, [router]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const stored = window.localStorage.getItem('app:shortcuts');
      if (stored) {
        const parsed = JSON.parse(stored) as NavItem[];
        setCustomShortcuts(parsed);
      }
    } catch {
      // ignore invalid data
    }
  }, []);

  const allPinnedNavItems = [...pinnedNavItems, ...customShortcuts];

  const handleAddShortcut = () => {
    if (typeof window === 'undefined') return;

    const name = window.prompt(
      t(
        'Shortcut name (e.g. My dashboard)',
        '请输入快捷导航名称（例如：我的看板）'
      )
    );
    if (!name) return;

    let path = window.prompt(
      t('Target path, e.g. /app/projects', '请输入目标路径，例如 /app/projects')
    );
    if (!path) return;

    path = path.trim();
    if (!path.startsWith('/')) {
      path = `/${path}`;
    }

    const newItem: NavItem = {
      href: path,
      label: { en: name, zh: name },
      icon: (active) => (
        <Star
          className={`h-4 w-4 ${
            active ? 'text-primary-foreground' : 'text-sidebar-foreground/50'
          }`}
          aria-hidden='true'
        />
      )
    };

    setCustomShortcuts((prev) => {
      const next = [...prev, newItem];
      try {
        window.localStorage.setItem('app:shortcuts', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Helper function to check if a path matches a nav item
  const isPathActive = (
    itemHref: string,
    itemHash: string | undefined,
    isShortcut: boolean
  ): boolean => {
    const normalizedPathname = pathname?.replace(/\/$/, '') || '';
    const normalizedHref = itemHref.replace(/\/$/, '');
    const isOntologyManager = itemHref === '/app/ontology-manager';

    // Handle Ontology Manager with hash
    if (isOntologyManager) {
      if (itemHash) {
        // For shortcuts with hash, check both pathname and hash
        // Only activate if hash matches exactly AND we came from shortcut
        if (pathname === itemHref && hash === `#${itemHash}`) {
          if (isShortcut) {
            // Check if we came from shortcut (not from tab click)
            if (typeof window !== 'undefined') {
              const fromShortcut =
                sessionStorage.getItem('ontology-manager:fromShortcut') ===
                'true';
              return fromShortcut;
            }
            return false;
          }
          return false;
        }
        return false;
      } else {
        // Main Ontology Manager nav: active when path matches
        // If there's a hash, check if we came from shortcut
        if (pathname === itemHref) {
          if (hash && hash !== '') {
            // If there's a hash, check if we came from shortcut
            if (typeof window !== 'undefined') {
              const fromShortcut =
                sessionStorage.getItem('ontology-manager:fromShortcut') ===
                'true';
              // Main nav should NOT be active if we came from shortcut
              return !fromShortcut;
            }
            // If no sessionStorage, assume we came from tab click, so main nav should be active
            return true;
          }
          // No hash, main nav is active
          return true;
        }
        return false;
      }
    }

    // Handle shortcuts: if same href exists in main nav, don't activate shortcut
    if (isShortcut) {
      const mainNavHasSameHref = mainNavItems.some((mainItem) => {
        const mainHref = mainItem.href.replace(/\/$/, '');
        return mainHref === normalizedHref;
      });
      if (mainNavHasSameHref) {
        return false; // Shortcut should never be active if main nav has same href
      }
    }

    // Special case: /app should only match exactly /app
    if (normalizedHref === '/app') {
      return normalizedPathname === '/app';
    }

    // Exact match
    if (normalizedPathname === normalizedHref) {
      // For shortcuts, check if any main nav item also matches exactly
      if (isShortcut) {
        const mainNavMatches = mainNavItems.some((mainItem) => {
          const mainHref = mainItem.href.replace(/\/$/, '');
          return mainHref === normalizedHref;
        });
        return !mainNavMatches;
      }
      return true;
    }

    // Check if pathname starts with href (for sub-routes)
    if (normalizedPathname.startsWith(normalizedHref + '/')) {
      // Find all nav items that could match this pathname
      const allNavItems = [...mainNavItems, ...allPinnedNavItems];

      // Find the most specific match (longest matching href)
      let mostSpecificMatch: { href: string; isMain: boolean } | null = null;

      for (const navItem of allNavItems) {
        const navHref = navItem.href.replace(/\/$/, '');
        if (
          normalizedPathname === navHref ||
          normalizedPathname.startsWith(navHref + '/')
        ) {
          const isMain = mainNavItems.some(
            (m) => m.href.replace(/\/$/, '') === navHref
          );
          if (
            !mostSpecificMatch ||
            navHref.length > mostSpecificMatch.href.length
          ) {
            mostSpecificMatch = { href: navHref, isMain };
          }
        }
      }

      if (mostSpecificMatch) {
        // Only activate if this item is the most specific match
        if (mostSpecificMatch.href === normalizedHref) {
          if (isShortcut) {
            // Shortcut can only be active if no main nav item matches
            return !mostSpecificMatch.isMain;
          } else {
            // Main nav item is active if it's the most specific match
            return true;
          }
        }
      }
    }

    return false;
  };

  const renderNavItem = (item: NavItem, isShortcut: boolean = false) => {
    const isOntologyManager = item.href === '/app/ontology-manager';
    const label = t(item.label.en, item.label.zh);
    const active = isPathActive(item.href, item.hash, isShortcut);
    const prefetchTarget = item.href;

    const iconNode = item.icon ? (
      <span className='flex h-5 w-5 flex-shrink-0 items-center justify-center'>
        {item.icon(active)}
      </span>
    ) : (
      <span
        className={`h-2 w-2 flex-shrink-0 rounded-full ${
          active ? 'bg-primary-foreground' : 'bg-sidebar-foreground/40'
        }`}
      />
    );

    const content = sidebarOpen ? (
      <div className='flex min-w-0 items-center gap-2.5'>
        {iconNode}
        <span
          className={`truncate text-sm ${active ? 'text-primary-foreground' : 'text-sidebar-foreground/70'}`}
        >
          {label}
        </span>
      </div>
    ) : (
      <div className='flex h-full w-full items-center justify-center'>
        {iconNode}
      </div>
    );

    const baseClasses = sidebarOpen
      ? `relative flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-all duration-200 ${
          active
            ? 'bg-primary text-primary-foreground shadow-md ring-1 ring-primary/40'
            : 'text-sidebar-foreground/70 hover:bg-sidebar-muted/70 hover:text-sidebar-foreground'
        }`
      : `flex h-10 w-full items-center justify-center rounded-lg transition-all duration-200 ${
          active
            ? 'bg-primary text-primary-foreground shadow-md ring-1 ring-primary/40'
            : 'text-sidebar-foreground/60 hover:bg-sidebar-muted/60 hover:text-sidebar-foreground'
        }`;

    if (item.disabled) {
      return (
        <div
          key={item.href}
          className={`${baseClasses} cursor-not-allowed opacity-60`}
          title={label}
        >
          {sidebarOpen ? (
            <>
              <div className='flex items-center gap-2'>
                {iconNode}
                <span className='truncate'>{label}</span>
              </div>
              <span className='text-sidebar-foreground/40 ml-2 text-[10px] font-medium'>
                预留
              </span>
            </>
          ) : (
            content
          )}
        </div>
      );
    }

    // Active indicator bar (only when sidebar is open)
    const activeIndicator =
      active && sidebarOpen ? (
        <div className='bg-primary-foreground/80 absolute top-1/2 left-0 h-8 w-1 -translate-y-1/2 rounded-r-full shadow-sm' />
      ) : null;

    if (item.hash) {
      const target = `${item.href}#${item.hash}`;
      return (
        <button
          key={target}
          type='button'
          className={baseClasses}
          title={label}
          aria-label={sidebarOpen ? undefined : label}
          onMouseEnter={() => router.prefetch(prefetchTarget)}
          onFocus={() => router.prefetch(prefetchTarget)}
          onClick={() => {
            // 如果是快捷方式，添加 fromShortcut 参数
            const url = isShortcut ? `${target}?fromShortcut=true` : target;
            startTransition(() => router.push(url));
            if (typeof window !== 'undefined') {
              window.location.hash = item.hash!;
              // 如果是快捷方式，设置 sessionStorage 标记
              if (isShortcut) {
                sessionStorage.setItem('ontology-manager:fromShortcut', 'true');
              }
            }
          }}
        >
          {activeIndicator}
          {content}
        </button>
      );
    }

    // Ontology Manager 主入口：直接跳转到 object-types，避免 discover
    if (isOntologyManager && !item.hash) {
      const target = '/app/ontology-manager#object-types';
      return (
        <button
          key={item.href}
          type='button'
          className={baseClasses}
          title={label}
          aria-label={sidebarOpen ? undefined : label}
          onMouseEnter={() => router.prefetch(prefetchTarget)}
          onFocus={() => router.prefetch(prefetchTarget)}
          onClick={() => {
            // 清除快捷方式标记，表示这是从主导航点击的
            if (typeof window !== 'undefined') {
              sessionStorage.removeItem('ontology-manager:fromShortcut');
            }
            startTransition(() => router.push(target));
            if (typeof window !== 'undefined') {
              window.location.hash = 'object-types';
            }
          }}
        >
          {activeIndicator}
          {content}
        </button>
      );
    }

    return (
      <Link
        key={item.href}
        href={item.href}
        className={`${baseClasses} no-underline hover:no-underline`}
        title={label}
        aria-label={sidebarOpen ? undefined : label}
        onMouseEnter={() => router.prefetch(prefetchTarget)}
        onFocus={() => router.prefetch(prefetchTarget)}
      >
        {activeIndicator}
        {content}
      </Link>
    );
  };

  return (
    <div className='bg-background text-foreground flex h-full min-h-0 overflow-hidden antialiased'>
      {/* 桌面端侧边栏 */}
      <aside
        className={`bg-sidebar text-sidebar-foreground border-sidebar-border hidden h-full border-r transition-all duration-300 ease-in-out md:flex md:flex-col md:overflow-y-auto ${
          sidebarOpen ? 'w-64 px-4 py-5' : 'w-16 px-2 py-4'
        }`}
      >
        <div className='flex-shrink-0'>
          <button
            type='button'
            onClick={() => !sidebarOpen && setSidebarOpen(true)}
            className={`mb-4 flex w-full items-center transition-colors ${
              sidebarOpen
                ? 'gap-3'
                : 'hover:bg-sidebar-muted/60 justify-center rounded-md py-1'
            }`}
            aria-label={
              sidebarOpen ? undefined : t('Expand sidebar', '展开侧边栏')
            }
          >
            <div className='from-primary to-primary/80 text-primary-foreground ring-primary/20 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold shadow-lg ring-1'>
              <span className='text-[14px] font-extrabold tracking-tight'>
                Z
              </span>
            </div>
            {sidebarOpen && (
              <div className='min-w-0'>
                <div className='text-sidebar-foreground text-base font-bold tracking-tight'>
                  ZPalantir
                </div>
              </div>
            )}
          </button>

          {/* 折叠按钮：侧边栏展开时在导航上方显示一个带文字的按钮 */}
          {sidebarOpen && (
            <div className='mb-4 flex justify-end'>
              <button
                type='button'
                className='border-sidebar-border bg-sidebar-muted/60 text-sidebar-foreground/70 hover:bg-sidebar-muted hover:text-sidebar-foreground inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium shadow-sm backdrop-blur-sm transition-all duration-200'
                onClick={() => setSidebarOpen(false)}
                aria-label={t('Collapse sidebar', '收起侧边栏')}
                title={t('Collapse sidebar', '收起侧边栏')}
              >
                <ChevronsLeft className='h-3.5 w-3.5' aria-hidden='true' />
                <span>{t('Collapse', '收起')}</span>
              </button>
            </div>
          )}

          {/* 主导航 */}
          <nav className='space-y-0.5'>
            {mainNavItems.map((item) => renderNavItem(item, false))}
          </nav>

          {/* Shortcuts 区域：收起时也显示图标 */}
          {allPinnedNavItems.length > 0 && (
            <div
              className={`mt-6 ${sidebarOpen ? 'border-sidebar-border border-t pt-4' : ''}`}
            >
              {sidebarOpen && (
                <div className='mb-3 flex items-center justify-between px-1'>
                  <p className='text-sidebar-foreground/50 text-xs font-semibold tracking-wider uppercase'>
                    {t('Shortcuts', '快捷方式')}
                  </p>
                  <button
                    type='button'
                    onClick={handleAddShortcut}
                    className='text-sidebar-foreground/50 hover:bg-sidebar-muted/60 hover:text-sidebar-foreground inline-flex h-5 w-5 items-center justify-center rounded-md'
                    aria-label={t('Add shortcut', '添加快捷导航')}
                  >
                    <Plus className='h-3.5 w-3.5' aria-hidden='true' />
                  </button>
                </div>
              )}
              <nav className='space-y-0.5'>
                {allPinnedNavItems.map((item) => renderNavItem(item, true))}
              </nav>
            </div>
          )}
        </div>

        {/* 底部：语言切换和头像 */}
        <div
          className={`border-sidebar-border flex-shrink-0 border-t ${sidebarOpen ? 'px-4 py-4' : 'px-2 py-3'}`}
        >
          {sidebarOpen ? (
            <div className='space-y-3'>
              {/* 语言切换 */}
              <div className='flex justify-center'>
                <LanguageSwitcher />
              </div>
              {/* 头像和用户信息 */}
              <button
                className='hover:bg-sidebar-muted/60 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors'
                aria-label={t('Account', '账户')}
              >
                <div className='border-sidebar-border bg-sidebar-muted text-sidebar-foreground inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border text-xs font-semibold shadow-sm'>
                  FN
                </div>
                <div className='min-w-0 flex-1'>
                  <div className='text-sidebar-foreground truncate text-sm font-semibold'>
                    Factory User
                  </div>
                  <div className='text-sidebar-foreground/60 truncate text-xs'>
                    {t('Account settings', '账户设置')}
                  </div>
                </div>
              </button>
            </div>
          ) : (
            <div className='space-y-3'>
              {/* 语言切换（紧凑模式） */}
              <div className='flex justify-center'>
                <LanguageSwitcher />
              </div>
              {/* 头像（紧凑模式） */}
              <div className='flex justify-center'>
                <button
                  className='border-sidebar-border bg-sidebar-muted text-sidebar-foreground hover:bg-sidebar-muted/80 inline-flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold shadow-sm transition-colors'
                  aria-label={t('Account', '账户')}
                >
                  FN
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      <div className='flex h-full min-h-0 flex-1 flex-col overflow-hidden'>
        <main className='from-background via-background to-muted/40 flex-1 overflow-y-auto bg-gradient-to-br px-6 py-6'>
          <div className='page-root w-full max-w-full min-w-0'>{children}</div>
        </main>
      </div>
    </div>
  );
}
