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
import { IconSchema, IconCheck, IconChevronDown } from '@tabler/icons-react';

const ontologies = [
  { rid: 'ri.ontology.main.idc-datacenter', name: 'IDC 数据中心' },
  { rid: 'ri.ontology.main.crm-system', name: 'CRM 系统' },
  { rid: 'ri.ontology.main.supply-chain', name: '供应链管理' }
];

export function OntologySwitcher() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(ontologies[0].rid);

  const selectedOntology = ontologies.find((o) => o.rid === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='ghost'
          role='combobox'
          aria-expanded={open}
          className='h-auto w-full justify-start gap-2 p-0 hover:bg-transparent'
        >
          <div className='bg-primary/10 flex size-8 shrink-0 items-center justify-center rounded-lg'>
            <IconSchema className='text-primary size-4' />
          </div>
          <div className='flex min-w-0 flex-1 flex-col items-start gap-0.5 text-left'>
            <span className='w-full truncate text-sm font-semibold'>
              {selectedOntology?.name}
            </span>
            <span className='text-muted-foreground w-full truncate font-mono text-[10px]'>
              {selectedOntology?.rid}
            </span>
          </div>
          <IconChevronDown className='ml-auto size-4 shrink-0 opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent className='p-0' align='start' sideOffset={4}>
        <Command>
          <CommandInput placeholder='搜索本体...' className='h-9' />
          <CommandList>
            <CommandEmpty>未找到本体</CommandEmpty>
            <CommandGroup>
              {ontologies.map((ontology) => (
                <CommandItem
                  key={ontology.rid}
                  value={ontology.rid}
                  onSelect={(currentValue) => {
                    setValue(currentValue);
                    setOpen(false);
                  }}
                  className='flex items-start gap-2 py-2'
                >
                  <IconSchema className='mt-0.5 size-4 shrink-0 opacity-50' />
                  <div className='flex min-w-0 flex-1 flex-col gap-0.5'>
                    <span className='text-sm'>{ontology.name}</span>
                    <span className='text-muted-foreground font-mono text-[10px] leading-tight break-all'>
                      {ontology.rid}
                    </span>
                  </div>
                  <IconCheck
                    className={cn(
                      'mt-0.5 size-4 shrink-0',
                      value === ontology.rid ? 'opacity-100' : 'opacity-0'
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
