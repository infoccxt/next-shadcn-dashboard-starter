'use client';

import React from 'react';
import { SidebarTrigger } from '../ui/sidebar';
import { Separator } from '../ui/separator';
import { Breadcrumbs } from '../breadcrumbs';
import SearchInput from '../search-input';
import { BranchSelector } from './branch-selector';
import { UnsavedChangesIndicator } from './unsaved-changes-indicator';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';

export default function Header() {
  return (
    <header className='flex h-16 shrink-0 items-center justify-between gap-4 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12'>
      <div className='flex items-center gap-2'>
        <SidebarTrigger className='-ml-1' />
        <Separator orientation='vertical' className='mr-2 h-4' />
        <Breadcrumbs />
      </div>

      <div className='flex flex-1 items-center justify-center px-4'>
        <div className='w-full max-w-md'>
          <SearchInput />
        </div>
      </div>

      <div className='flex items-center gap-3'>
        <BranchSelector />
        <UnsavedChangesIndicator />
        <Button size='sm' className='h-9 gap-1'>
          <Plus className='h-4 w-4' />
          <span>新建</span>
        </Button>
      </div>
    </header>
  );
}
