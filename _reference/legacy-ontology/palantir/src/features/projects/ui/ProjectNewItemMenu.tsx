'use client';

import type { ComponentType, SVGProps } from 'react';

export type NewItem = {
  id: string;
  label: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  category: string;
};

type NewItemCategory = {
  id: string;
  label: string;
};

type ProjectNewItemMenuProps = {
  open: boolean;
  categories: NewItemCategory[];
  items: NewItem[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onSelectItem: (itemId: string) => void;
  onClose: () => void;
};

export function ProjectNewItemMenu({
  open,
  categories,
  items,
  selectedCategory,
  onSelectCategory,
  onSelectItem,
  onClose
}: ProjectNewItemMenuProps) {
  if (!open) return null;

  return (
    <>
      <div className='fixed inset-0 z-40' onClick={onClose} />
      <div className='border-border bg-card absolute top-full right-0 z-50 mt-2 w-[720px] rounded-xl border shadow-xl'>
        <div className='flex h-[560px]'>
          <div className='border-border bg-muted w-64 border-r p-4'>
            <div className='mb-4'>
              <div className='relative'>
                <input
                  type='text'
                  placeholder='Search for apps...'
                  className='border-input bg-background text-foreground focus:border-primary focus:ring-ring/30 w-full rounded-lg border px-3 py-2 pl-9 text-xs outline-none focus:ring-2'
                />
                <svg
                  className='text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
                  />
                </svg>
              </div>
            </div>
            <div className='space-y-1'>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => onSelectCategory(category.id)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-card/60'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className='flex-1 overflow-y-auto p-4'>
            <div className='space-y-2'>
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectItem(item.id)}
                    className='border-border bg-card hover:border-border/70 hover:bg-muted flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors'
                  >
                    <Icon className='text-muted-foreground mt-0.5 h-5 w-5 flex-shrink-0' />
                    <div className='flex-1'>
                      <p className='text-foreground text-sm font-medium'>
                        {item.label}
                      </p>
                      <p className='text-muted-foreground mt-1 text-xs'>
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className='border-border text-muted-foreground mt-4 border-t pt-3 text-[11px]'>
              <span className='font-medium'>HOTKEYS</span>
              <span className='border-border bg-muted mx-2 rounded border px-2 py-0.5'>
                shift
              </span>
              <span className='border-border bg-muted rounded border px-2 py-0.5'>
                N
              </span>
              <span className='ml-2'>Open menu</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
