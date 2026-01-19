'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from '@/components/ui/command';
import { cn } from '@/lib/utils';
import { GitBranch, GitPullRequest, Check } from 'lucide-react';

const branches = [
  { value: 'main', label: 'main' },
  { value: 'develop', label: 'develop' },
  { value: 'feature/new-header', label: 'feature/new-header' },
  { value: 'fix/auth-bug', label: 'fix/auth-bug' }
];

export function BranchSelector() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState('main');

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          role='combobox'
          aria-expanded={open}
          className='w-[200px] justify-between text-xs font-medium'
        >
          <span className='flex items-center gap-2 truncate'>
            <GitBranch className='text-muted-foreground h-3.5 w-3.5' />
            {value}
          </span>
          <GitPullRequest className='ml-2 h-3.5 w-3.5 shrink-0 opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-[200px] p-0' align='end'>
        <Command>
          <CommandInput placeholder='Search branch...' className='h-9' />
          <CommandList>
            <CommandEmpty>No branch found.</CommandEmpty>
            <CommandGroup heading='Branches'>
              {branches.map((branch) => (
                <CommandItem
                  key={branch.value}
                  value={branch.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? '' : currentValue);
                    setOpen(false);
                  }}
                  className='text-xs'
                >
                  <GitBranch className='text-muted-foreground mr-2 h-3.5 w-3.5' />
                  {branch.label}
                  <Check
                    className={cn(
                      'ml-auto h-4 w-4',
                      value === branch.value ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
