'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { Product } from '@/constants/data';
import { Column, ColumnDef } from '@tanstack/react-table';
import { Text } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { CATEGORY_OPTIONS } from './options';

function HeaderText({ labelKey }: { labelKey: string }) {
  const { t } = useI18n();
  return t(labelKey);
}

function SortableHeader<TData>({
  column,
  labelKey
}: {
  column: Column<TData, unknown>;
  labelKey: string;
}) {
  const { t } = useI18n();
  return <DataTableColumnHeader column={column} title={t(labelKey)} />;
}

function ActionsCell({ id }: { id: number }) {
  const { t } = useI18n();
  return (
    <div className='flex items-center justify-end gap-1'>
      <Button asChild variant='ghost' size='sm' className='h-8 px-2'>
        <Link href={`/dashboard/product/${id}`}>{t('common.view')}</Link>
      </Button>
      <Button asChild variant='ghost' size='sm' className='h-8 px-2'>
        <Link href={`/dashboard/product/${id}#edit`}>{t('common.edit')}</Link>
      </Button>
    </div>
  );
}

function getProductStatus(id: number) {
  const mod = id % 3;
  if (mod === 0) return 'archived' as const;
  if (mod === 1) return 'active' as const;
  return 'draft' as const;
}

export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: 'photo_url',
    header: () => <HeaderText labelKey='templates.list.columns.image' />,
    cell: ({ row }) => {
      return (
        <div className='bg-muted/70 flex h-10 w-10 items-center justify-center rounded-md'>
          <Image
            src='/favicon.ico'
            alt={row.getValue('name')}
            width={20}
            height={20}
            className='object-contain opacity-70'
          />
        </div>
      );
    }
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }: { column: Column<Product, unknown> }) => (
      <SortableHeader column={column} labelKey='templates.list.columns.name' />
    ),
    cell: ({ row, cell }) => (
      <Link
        href={`/dashboard/product/${row.original.id}`}
        className='text-foreground hover:text-primary block truncate'
      >
        {cell.getValue<Product['name']>()}
      </Link>
    ),
    meta: {
      label: 'Name',
      placeholder: 'Search…',
      variant: 'text',
      icon: Text
    },
    enableColumnFilter: true
  },
  {
    id: 'category',
    accessorKey: 'category',
    header: ({ column }: { column: Column<Product, unknown> }) => (
      <SortableHeader
        column={column}
        labelKey='templates.list.columns.category'
      />
    ),
    cell: ({ cell }) => {
      const category = cell.getValue<Product['category']>();

      return (
        <Badge variant='outline' className='capitalize'>
          {category}
        </Badge>
      );
    },
    enableColumnFilter: true,
    filterFn: (row, id, value) => {
      if (!Array.isArray(value)) return true;
      return value.includes(row.getValue(id));
    },
    meta: {
      label: 'categories',
      variant: 'multiSelect',
      options: CATEGORY_OPTIONS
    }
  },
  {
    id: 'status',
    header: ({ column }: { column: Column<Product, unknown> }) => (
      <SortableHeader
        column={column}
        labelKey='templates.list.columns.status'
      />
    ),
    cell: ({ row }) => {
      const status = getProductStatus(row.original.id);
      return (
        <Badge variant='secondary' className='capitalize'>
          {status}
        </Badge>
      );
    }
  },
  {
    accessorKey: 'price',
    header: () => <HeaderText labelKey='templates.list.columns.price' />
  },
  {
    accessorKey: 'description',
    header: () => <HeaderText labelKey='templates.list.columns.description' />
  },

  {
    id: 'actions',
    header: () => <HeaderText labelKey='templates.list.columns.actions' />,
    cell: ({ row }) => <ActionsCell id={row.original.id} />
  }
];
