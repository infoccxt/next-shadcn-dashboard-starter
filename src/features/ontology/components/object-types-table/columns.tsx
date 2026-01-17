'use client';

import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { ObjectType } from '@/features/ontology/types';
import { Column, ColumnDef } from '@tanstack/react-table';

function SortableHeader<TData>({
  column,
  labelKey,
  defaultTitle
}: {
  column: Column<TData, unknown>;
  labelKey: string;
  defaultTitle: string;
}) {
  const { t } = useI18n();
  return (
    <DataTableColumnHeader column={column} title={t(labelKey, defaultTitle)} />
  );
}

function ActionsHeader() {
  const { t } = useI18n();
  return (
    <span className='text-muted-foreground text-xs font-medium'>
      {t('templates.list.columns.actions', '操作')}
    </span>
  );
}

export const createObjectTypeColumns = (actions?: {
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}): ColumnDef<ObjectType>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.objectTypes.columns.name'
        defaultTitle='中文名称'
      />
    ),
    cell: ({ row, cell }) => {
      const name = cell.getValue<string>();
      return (
        <button
          onClick={() => actions?.onView?.(row.original.id)}
          className='hover:text-primary flex items-center gap-2 text-left'
        >
          <div className='border-input bg-muted text-muted-foreground flex h-6 w-6 items-center justify-center rounded border text-xs font-medium'>
            {name?.[0] ?? '?'}
          </div>
          <span className='text-sm font-medium'>{name}</span>
        </button>
      );
    }
  },
  {
    id: 'apiName',
    accessorKey: 'apiName',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.objectTypes.columns.identifier'
        defaultTitle='英文名称'
      />
    ),
    cell: ({ cell }) => (
      <span className='font-mono text-sm'>{cell.getValue<string>()}</span>
    )
  },
  {
    id: 'description',
    accessorKey: 'description',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='templates.list.columns.description'
        defaultTitle='描述'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-muted-foreground block max-w-xs truncate text-sm'>
        {cell.getValue<string>() && cell.getValue<string>() !== '—'
          ? cell.getValue<string>()
          : '—'}
      </span>
    )
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.createdAt'
        defaultTitle='创建时间'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>
        {new Date(cell.getValue<string>()).toLocaleString()}
      </span>
    )
  },
  {
    id: 'actions',
    header: () => <ActionsHeader />,
    cell: ({ row }) => (
      <div className='flex items-center justify-end gap-3'>
        <button
          type='button'
          onClick={() => actions?.onView?.(row.original.id)}
          className='text-primary text-sm hover:underline'
        >
          查看
        </button>
        <button
          type='button'
          onClick={() => actions?.onEdit?.(row.original.id)}
          className='text-primary text-sm hover:underline'
        >
          编辑
        </button>
        <button
          type='button'
          onClick={() => actions?.onDelete?.(row.original.id)}
          className='text-primary text-sm hover:underline'
        >
          删除
        </button>
      </div>
    )
  }
];
