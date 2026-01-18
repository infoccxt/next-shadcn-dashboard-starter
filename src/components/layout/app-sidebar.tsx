'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from '@/components/ui/sidebar';
import { UserAvatarProfile } from '@/components/user-avatar-profile';
import { navGroups } from '@/config/nav-config';
import { useMediaQuery } from '@/hooks/use-media-query';
import { useOrganization, useUser } from '@clerk/nextjs';
import { useFilteredNavItems } from '@/hooks/use-nav';
import {
  IconBell,
  IconChevronsDown,
  IconCreditCard,
  IconLogout,
  IconUserCircle
} from '@tabler/icons-react';
import { SignOutButton } from '@clerk/nextjs';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import * as React from 'react';
import { Icons } from '../icons';
import { OrgSwitcher } from '../org-switcher';
import { Separator } from '../ui/separator';
import { useI18n } from '@/components/shared/i18n-provider';
import { LanguageSwitcher } from './language-switcher';
import { ThemeSelector } from '../theme-selector';
import { ModeToggle } from './ThemeToggle/theme-toggle';

export default function AppSidebar() {
  const pathname = usePathname();
  const { isOpen } = useMediaQuery();
  const { user } = useUser();
  const { organization } = useOrganization();
  const router = useRouter();
  const { t } = useI18n();
  const businessGroup = navGroups.find((g) => g.key === 'business');
  const templatesGroup = navGroups.find((g) => g.key === 'templates');
  const showUserMenu = !!user;

  const businessItems = useFilteredNavItems(businessGroup?.items ?? []);
  const templateItems = useFilteredNavItems(templatesGroup?.items ?? []);

  React.useEffect(() => {
    // Side effects based on sidebar state changes
  }, [isOpen]);

  return (
    <Sidebar collapsible='icon'>
      <SidebarHeader>
        <OrgSwitcher />
      </SidebarHeader>
      <SidebarContent className='overflow-x-hidden'>
        <div className='flex h-full flex-col'>
          <SidebarGroup>
            <SidebarGroupLabel>
              {t(businessGroup?.titleKey ?? 'sidebar.business')}
            </SidebarGroupLabel>
            <SidebarMenu>
              {businessItems.length === 0 ? (
                <SidebarMenuItem>
                  <SidebarMenuButton
                    type='button'
                    disabled
                    className='text-muted-foreground justify-start'
                  >
                    <span>{t('sidebar.comingSoon')}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ) : (
                businessItems.map((item) => {
                  const Icon = item.icon ? Icons[item.icon] : Icons.logo;
                  const isActive = pathname === item.url;
                  const label = item.label ? t(item.label) : item.title;

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        tooltip={label}
                        isActive={isActive}
                      >
                        <Link href={item.url}>
                          <Icon />
                          <span>{label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })
              )}
            </SidebarMenu>
          </SidebarGroup>

          <div className='mt-auto'>
            <Separator className='my-2' />
            <SidebarGroup>
              <SidebarGroupLabel>
                {t(templatesGroup?.titleKey ?? 'sidebar.templates')}
              </SidebarGroupLabel>
              <SidebarMenu>
                {templateItems.map((item) => {
                  const Icon = item.icon ? Icons[item.icon] : Icons.logo;
                  const isActive = pathname === item.url;
                  const label = item.label ? t(item.label) : item.title;

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        tooltip={label}
                        isActive={isActive}
                      >
                        <Link href={item.url}>
                          <Icon />
                          <span>{label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroup>
          </div>
        </div>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className='flex flex-col gap-2 py-2'>
              <div className='flex items-center justify-center'>
                <LanguageSwitcher />
              </div>
              <div className='flex items-center justify-center gap-2 group-data-[collapsible=icon]:flex-col'>
                <ModeToggle />
                <ThemeSelector />
              </div>
            </div>
          </SidebarMenuItem>
          {showUserMenu ? (
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size='lg'
                    className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
                  >
                    <UserAvatarProfile
                      className='h-8 w-8 rounded-lg'
                      showInfo
                      user={user}
                    />
                    <IconChevronsDown className='ml-auto size-4' />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className='w-56 rounded-lg'
                  side='bottom'
                  align='end'
                  sideOffset={4}
                >
                  <DropdownMenuLabel className='p-0 font-normal'>
                    <div className='px-1 py-1.5'>
                      <UserAvatarProfile
                        className='h-8 w-8 rounded-lg'
                        showInfo
                        user={user}
                      />
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />

                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={() => router.push('/dashboard/profile')}
                    >
                      <IconUserCircle className='mr-2 h-4 w-4' />
                      {t('userMenu.profile')}
                    </DropdownMenuItem>
                    {organization && (
                      <DropdownMenuItem
                        onClick={() => router.push('/dashboard/billing')}
                      >
                        <IconCreditCard className='mr-2 h-4 w-4' />
                        {t('userMenu.billing')}
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem>
                      <IconBell className='mr-2 h-4 w-4' />
                      {t('userMenu.notifications')}
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <IconLogout className='mr-2 h-4 w-4' />
                    <SignOutButton redirectUrl='/auth/sign-in'>
                      {t('userMenu.signOut')}
                    </SignOutButton>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          ) : null}
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
