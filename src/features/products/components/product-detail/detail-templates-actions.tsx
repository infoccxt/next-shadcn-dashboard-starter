'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet';
import { Product } from '@/constants/data';
import { useMemo, useState } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';

function getProductStatus(id: number) {
  const mod = id % 3;
  if (mod === 0) return 'archived';
  if (mod === 1) return 'active';
  return 'draft';
}

export function DetailTemplatesActions({ product }: { product: Product }) {
  const { t } = useI18n();
  const [createOpen, setCreateOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const categories = useMemo(
    () =>
      Array.from(
        new Set([
          product.category,
          'electronics',
          'furniture',
          'home',
          'beauty'
        ])
      ),
    [product.category]
  );

  const [name, setName] = useState('');
  const [category, setCategory] = useState(product.category);
  const [status, setStatus] = useState<'active' | 'draft' | 'archived'>(
    'active'
  );

  return (
    <div className='flex items-center gap-2'>
      <Button variant='outline' size='sm'>
        {t('templates.detail.actions.edit')}
      </Button>
      <Button variant='outline' size='sm'>
        {t('templates.detail.actions.disable')}
      </Button>

      <Button variant='default' size='sm' onClick={() => setCreateOpen(true)}>
        {t('templates.detail.actions.create')}
      </Button>
      <Button variant='outline' size='sm' onClick={() => setSheetOpen(true)}>
        {t('templates.detail.actions.moreInfo')}
      </Button>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create (Template)</DialogTitle>
            <DialogDescription>
              Frontend-only sample form. No API calls.
            </DialogDescription>
          </DialogHeader>

          <div className='grid gap-4'>
            <div className='grid gap-2'>
              <Label htmlFor='create-name'>Name</Label>
              <Input
                id='create-name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder='Product name'
              />
            </div>

            <div className='grid gap-2'>
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder='Select category' />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className='grid gap-2'>
              <Label>Status</Label>
              <Select
                value={status}
                onValueChange={(v) => setStatus(v as typeof status)}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select status' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='active'>Active</SelectItem>
                  <SelectItem value='draft'>Draft</SelectItem>
                  <SelectItem value='archived'>Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant='outline'>
                {t('templates.detail.actions.cancel')}
              </Button>
            </DialogClose>
            <Button
              onClick={() => {
                setCreateOpen(false);
              }}
            >
              {t('templates.detail.actions.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side='right'>
          <SheetHeader>
            <SheetTitle>Config (Template)</SheetTitle>
            <SheetDescription>
              Reusable key/value layout for drawers/sheets.
            </SheetDescription>
          </SheetHeader>

          <div className='px-4 text-sm'>
            <dl className='grid gap-3'>
              <div className='grid gap-1'>
                <dt className='text-muted-foreground'>ID</dt>
                <dd className='font-medium'>#{product.id}</dd>
              </div>
              <div className='grid gap-1'>
                <dt className='text-muted-foreground'>Category</dt>
                <dd className='font-medium'>{product.category}</dd>
              </div>
              <div className='grid gap-1'>
                <dt className='text-muted-foreground'>Status</dt>
                <dd className='font-medium'>{getProductStatus(product.id)}</dd>
              </div>
              <div className='grid gap-1'>
                <dt className='text-muted-foreground'>Updated</dt>
                <dd className='font-medium'>
                  {new Date(product.updated_at).toLocaleString()}
                </dd>
              </div>
            </dl>
          </div>

          <SheetFooter>
            <SheetClose asChild>
              <Button className='w-full' variant='outline'>
                {t('templates.detail.actions.close')}
              </Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
